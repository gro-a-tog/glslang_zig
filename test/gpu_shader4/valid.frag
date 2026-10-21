#version 120
#extension GL_EXT_gpu_shader4 : require

uniform sampler2D page;
flat varying unsigned int v_shape;
flat varying ivec2 v_cell;
noperspective varying float v_depth;
centroid varying vec2 v_uv;
varying out vec4 out_color;
varying out uvec4 out_bits;

void main() {
    ivec2 at = (v_cell ^ ivec2(1)) % 4;
    out_color = texelFetch2D(page, at, 0) * v_depth + vec4(v_uv, 0.0, 0.0);
    out_bits = uvec4(v_shape, v_shape % 2u, unsigned int(out_color.x), 0u);
}
