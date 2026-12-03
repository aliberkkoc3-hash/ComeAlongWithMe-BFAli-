#pragma header

uniform float aberration;

void main()
{
    vec2 uv = openfl_TextureCoordv;
    vec4 center = flixel_texture2D(bitmap, uv);

    if (abs(aberration) < 0.0001)
    {
        gl_FragColor = center;
        return;
    }

    vec2 d = uv - 0.5;
    vec2 trueAberration = aberration * (d * d * d);

    float r = flixel_texture2D(bitmap, uv + trueAberration).r;
    float b = flixel_texture2D(bitmap, uv - trueAberration).b;

    gl_FragColor = vec4(r, center.g, b, center.a);
}
