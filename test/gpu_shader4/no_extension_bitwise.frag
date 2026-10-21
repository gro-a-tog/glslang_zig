#version 120

void main() {
    int cell = 3;
    gl_FragColor = vec4(float(cell & 1));
}
