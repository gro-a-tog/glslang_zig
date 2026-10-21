# glslang_zig

This is a fork of [Games by Mason's glslang_zig](https://codeberg.org/Games-by-Mason/glslang_zig)
whose `zig-master` branch carries `build.zig` changes, so it builds with Zig master
(tested with 0.17.0-dev.2377+b6896c430). Glslang, SPIRV-Tools and SPIRV-Headers are the
upstream versions pinned in `build.zig.zon`, except for glslang's files under `patched/`,
which the build uses in place of upstream's. They teach glslang GL_EXT_gpu_shader4: see below.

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
* Glslang's tests are not built. `zig build test` checks this fork's GL_EXT_gpu_shader4 against
  the shaders in `test/gpu_shader4`.
* Compiler flags for exceptions, rtti, etc are not configurable (see [build.zig](build.zig) for current values.)

## GL_EXT_gpu_shader4

Glslang takes `#extension GL_EXT_gpu_shader4` in desktop GLSL before 1.30, so that shaders for
OpenGL 2.1 drivers with the extension can be checked as those drivers take them. Of the
extension, it knows:

* `unsigned int`, which is glslang's `uint` (`uint` itself stays an identifier), `uvec2` to
  `uvec4`, and unsigned literals;
* `%`, `~`, `<<`, `>>`, `&`, `|` and `^`, and their assignments, on integers;
* integer attributes, integer varyings, which must be `flat`, and `flat` and `noperspective`
  varyings;
* `varying out` fragment outputs, which can't be arrays;
* `gl_VertexID` and `texelFetch2D`.

The rest of it isn't declared: its integer, array, buffer and cube shadow samplers,
`gl_PrimitiveID`, `truncate`, `round`, the texture functions besides `texelFetch2D`, and the
integer overloads of `abs`, `sign`, `min`, `max`, `clamp` and the vector relational functions.
A call to one of those overloads takes the float function instead, its arguments converted, as
in GLSL 1.20 without the extension; using the rest fails to compile.

`glslang_tab.cpp` is made from `glslang.y` with bison 3.8.2, as glslang's README says.

## How To Change the Glslang Version

The version of glslang is set in [build.zig.zon](build.zig.zon).

Glslang depends on SPIRV-Headers, and SPIRV-Tools. When changing the glslang version you may need to update these dependencies, to find out if this is necessary check your glslang's `known-good.json`.

The files under `patched/` are whole copies of upstream's. Replace them with the new version's
and apply this fork's changes to them again: the commits that change them show those changes.
Then make `glslang_tab.cpp` again and run `zig build test`.

Glslang and SPIRV-Tools' official build processes generate headers at compile time. These are cached in the `generated` directory, and can be regenerated via the official build processes.
