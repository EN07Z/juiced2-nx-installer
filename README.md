# juiced2-nx-installer

Web installer for **[juiced2-nx](https://github.com/EN07Z/juiced2-nx)** (`Juiced 2: Hot Import Nights`, Xbox 360 title ID `545107D5`), built from `renut_nx_ultimate_installer` (with layout inspired by `blur-nx-installer`).

Everything runs locally in your browser — your game files and Title Update 1 are never uploaded.

## What it builds

- **`switch/juiced2-nx/juiced2-nx.nro`**: the `1.0.0` release NRO (built with `-DBANJO_RENUT_RELEASE_SHADERS=ON`, no game shaders bundled).
- **`switch/juiced2-nx/deko3d_glsl.bin`**: shaders translated from your own disc + Title Update 1 (`renut7-bnxglsl1`).
- **`switch/juiced2-nx/game_root/`**: your extracted game files + `default.xexp`, with options for:
  - **Compress game files with LZ4-HC** (on by default, lossless): packs 272 `.bdl`, `.zdf`, `.dlt`, `.bol`, `.cld`, `.shi`, `.fxl`/`.fxltex`, `.btf`, and `.o` files from `3.30 GB` to `1.45 GB` (saves `1.80 GB`, `3.30 GB` total instead of `5.10 GB`).
  - **Re-encode XACT audio banks (`.xwb`) to Opus** (on by default, optional lossy): shrinks 100 `.xwb` files from `436 MB` to `283 MB` (saves `153 MB`).
  - **Precompile shader variants** (off by default): note that the bundled `wasm/uam.wasm` is currently `uam110-sw8-bnx4`, whereas `juiced2-nx 1.0.0` expects `uam110-sw8-bnx7` (FMZ `mul_zero_wins`). Leaving it unticked makes the Switch compile cleanly on first launch using its built-in `bnx7` compiler; rebuild `wasm/uam` with Emscripten 6.0.11 from `juiced2-nx` to enable browser-side `bnx7` precompilation.
- **`switch/juiced2-nx/cache/vfs_index_game_root.bin`**: pre-built VFS index so the first launch skips scanning the folder.

## License

GPL-3.0 (see [LICENSE](LICENSE)). Third-party components are listed in [NOTICES.md](NOTICES.md).
