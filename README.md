# glslang_zig

This is a fork of Games by Mason's
[glslang_zig](https://codeberg.org/Games-by-Mason/glslang_zig) that builds with
Zig master and adds [GL_EXT_gpu_shader4](#gl_ext_gpu_shader4) to glslang. It
is upstream commit 8cdaa90 with these changes, tested with Zig
0.17.0-dev.2377+b6896c430, the minimum version in `build.zig.zon`. The
glslang, SPIRV-Tools and SPIRV-Headers sources are the upstream versions that
`build.zig.zon` pins. The build replaces eight of glslang's files with the
patched copies in `patched/`, which add the extension. Fetch the `zig-master`
branch: `zig fetch --save git+https://github.com/gro-a-tog/glslang_zig#zig-master`.

Glslang ported to the Zig build system. If you're compiling shaders from the build system, see also [mr_glsl](https://codeberg.org/Games-by-Mason/mr_glsl).

Contributions or bug reports are welcome if behavior differs from official build system.

# Zig Version

See `build.zig.zon` for the current Zig version. For support for previous versions of Zig, see [releases](https://codeberg.org/Games-by-Mason/mr_glsl/tags).

## Usage

See [mr_glsl](https://codeberg.org/Games-by-Mason/mr_glsl) for example usage.

## Version

See [build.zig.zon](build.zig.zon) for current version info of the form `$PACKAGE_VERSION+$GLSLANG_VERSION`.

## Known Differences

* The official build process has a web target for the `glslang` artifact, but this project does not. Contributions are welcome.
* The official build process symlinks `glslang` to `glslangValidator`. This build outputs `glslangValidator` instead of `glslang` and does not provide a symlink because the library artifact is already named `glslang`.
* Glslang's own tests are not built. `zig build test` checks this fork's GL_EXT_gpu_shader4
  support against the shaders in `test/gpu_shader4`.
* Compiler flags for exceptions, rtti, etc are not configurable (see [build.zig](build.zig) for current values.)

## GL_EXT_gpu_shader4

Glslang accepts `#extension GL_EXT_gpu_shader4` in desktop GLSL before 1.30. This lets you
validate shaders for OpenGL 2.1 drivers that support the extension, as those drivers would
compile them. With the extension enabled, glslang accepts:

* `unsigned int`, which it treats as `uint`. `uint` on its own stays an identifier.
* `uvec2`, `uvec3` and `uvec4`, and unsigned integer literals.
* The operators `%`, `~`, `<<`, `>>`, `&`, `|` and `^` on integers, and their compound
  assignments.
* Integer attributes and integer varyings. An integer varying must be `flat`.
* The `flat` and `noperspective` qualifiers on varyings.
* `varying out` fragment outputs, which cannot be arrays.
* `gl_VertexID` and `texelFetch2D`.

Glslang does not declare the rest of the extension:

* its integer, array, buffer and cube shadow samplers
* `gl_PrimitiveID`, `truncate` and `round`
* the texture functions other than `texelFetch2D`
* the integer overloads of `abs`, `sign`, `min`, `max`, `clamp` and the vector relational
  functions

A call to one of those integer overloads resolves to the float function and converts its
arguments, as GLSL 1.20 does without the extension. Any other use of the undeclared parts fails
to compile.

`patched/` holds a `glslang_tab.cpp` that Bison 3.8.2 generated from the patched `glslang.y`,
with the command that glslang's README gives.

## How To Change the Glslang Version

The version of glslang is set in [build.zig.zon](build.zig.zon).

Glslang depends on SPIRV-Headers, and SPIRV-Tools. When changing the glslang version you may need to update these dependencies, to find out if this is necessary check your glslang's `known-good.json`.

The files under `patched/` are complete copies of glslang's files. When you change the glslang
version, replace them with the new version's files and apply this fork's changes again. The
commits that change `patched/` show those changes. Then regenerate `glslang_tab.cpp` with Bison
and run `zig build test`.

Glslang and SPIRV-Tools' official build processes generate headers at compile time. These are cached in the `generated` directory, and can be regenerated via the official build processes.
