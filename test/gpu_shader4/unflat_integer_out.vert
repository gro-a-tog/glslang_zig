#version 120
#extension GL_EXT_gpu_shader4 : require

varying unsigned int v_shape;

void main() {
    v_shape = 1u;
    gl_Position = vec4(0.0);
}
