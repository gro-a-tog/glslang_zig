#version 120
#extension GL_EXT_gpu_shader4 : require

varying out vec4 out_colors[2];

void main() {
    out_colors[0] = vec4(1.0);
}
