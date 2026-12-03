#pragma header

uniform float uTime;
uniform float iMouseX;
uniform int NUM_SAMPLES;
uniform float glitchMultiply;

float sat(float t)
{
    return clamp(t, 0.0, 1.0);
}

vec3 spectrum_offset(float t)
{
    float t0 = 3.0 * t - 1.5;
    return clamp(vec3(-t0, 1.0 - abs(t0), t0), 0.0, 1.0);
}

float rand(vec2 n)
{
    return fract(sin(dot(n, vec2(12.9898, 78.233))) * 43758.5453);
}

float mytrunc(float x, float num_levels)
{
    float lvl = max(1.0, num_levels);
    return floor(x * lvl) / lvl;
}

void main()
{
    vec2 uv = openfl_TextureCoordv;

    if (abs(glitchMultiply) < 0.0001 || NUM_SAMPLES <= 1)
    {
        gl_FragColor = flixel_texture2D(bitmap, uv);
        return;
    }

    float time = mod(uTime, 32.0);
    float GLITCH = (0.1 + iMouseX / openfl_TextureSize.x) * glitchMultiply;

    float gnm = sat(GLITCH);
    float tTrunc = mytrunc(time, 6.0);
    float rnd0 = rand(vec2(tTrunc, tTrunc));
    float r0 = sat((1.0 - gnm) * 0.7 + rnd0);

    float rnd1 = rand(vec2(mytrunc(uv.x, 10.0 * r0), time));
    float r1 = 0.5 - 0.5 * gnm + rnd1;
    r1 = 1.0 - max(0.0, (r1 < 1.0 ? r1 : 0.9999999));

    float rnd2 = rand(vec2(mytrunc(uv.y, 40.0 * r1), time));
    float r2 = sat(rnd2);

    float rnd3 = rand(vec2(mytrunc(uv.y, 10.0 * r0), time));
    float r3 = (1.0 - sat(rnd3 + 0.8)) - 0.1;

    float pxrnd = rand(uv + time);

    float ofs = 0.05 * r2 * GLITCH * (rnd0 > 0.5 ? 1.0 : -1.0);
    ofs += 0.5 * pxrnd * ofs;

    uv.y += 0.1 * r3 * GLITCH;

    int samples = NUM_SAMPLES > 6 ? 6 : NUM_SAMPLES;
    float rcpSamples = 1.0 / float(samples);

    vec4 sum = vec4(0.0);
    vec3 wsum = vec3(0.0);

    for (int i = 0; i < 6; ++i)
    {
        if (i >= samples) break;
        float t = float(i) * rcpSamples;
        uv.x = sat(uv.x + ofs * t);
        vec4 samplecol = flixel_texture2D(bitmap, uv);
        vec3 s = spectrum_offset(t);
        sum.rgb += samplecol.rgb * s;
        sum.a += samplecol.a;
        wsum += s;
    }

    gl_FragColor = vec4(sum.rgb / max(vec3(0.0001), wsum), sum.a * rcpSamples);
}
