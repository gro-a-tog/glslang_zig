#version 120

uniform sampler2D page;

void main() {
    gl_FragColor = texelFetch2D(page, ivec2(0), 0);
}
