#version 120

attribute int shape;

void main() {
    gl_Position = vec4(float(shape));
}
