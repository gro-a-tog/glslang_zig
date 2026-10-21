#version 120
#extension GL_EXT_gpu_shader4 : require

attribute uvec4 joints;
attribute unsigned int shape;
flat varying unsigned int v_shape;
flat varying ivec2 v_cell;
noperspective varying float v_depth;
centroid varying vec2 v_uv;

void main() {
    unsigned int bits = shape;
    bits = (bits << 16u) | (bits >> 16u);
    bits = ((bits & 0x55555555u) << 1u) ^ ~bits;
    bits %= 7u;
    int corner = gl_VertexID % 4;
    corner <<= 1;
    v_shape = bits + joints.x;
    v_cell = ivec2(corner & 1, corner >> 1);
    v_depth = float(corner);
    v_uv = vec2(v_cell);
    gl_Position = vec4(vec2(v_cell) * 2.0 - 1.0, 0.0, 1.0);
}
