#pragma header

uniform float binaryIntensity;
uniform float negativity;

void main()
{
    vec2 uv = openfl_TextureCoordv.xy;
    vec4 color;

    if (binaryIntensity > 0.0001)
    {
        float psize = 0.04 * binaryIntensity;
        vec2 p = floor(uv / psize + 0.5) * psize;

        vec4 colSnap = flixel_texture2D(bitmap, p);

        float baseLum = max(0.0001, 1.0 - dot(colSnap.rgb, vec3(0.333333)));
        float lum = pow(baseLum, binaryIntensity);

        float qsize = max(0.00001, psize * lum);
        vec2 q = floor(uv / qsize + 0.5) * qsize;

        vec2 r = (p - q) * lum + uv;
        color = flixel_texture2D(bitmap, r);
    }
    else
    {
        color = flixel_texture2D(bitmap, uv);
    }

    if (negativity > 0.0001)
    {
        vec4 invColor = vec4((1.0 - color.rgb) * color.a, color.a);
        gl_FragColor = mix(color, invColor, negativity);
    }
    else
    {
        gl_FragColor = color;
    }
}
