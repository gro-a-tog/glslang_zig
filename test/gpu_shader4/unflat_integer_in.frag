#version 120
#extension GL_EXT_gpu_shader4 : require

varying int v_shape;
varying out vec4 out_color;

void main() {
    out_color = vec4(v_shape);
}
