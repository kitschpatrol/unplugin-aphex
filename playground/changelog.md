# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Entries are drafted with LLM assistance via [Chagent](https://github.com/kitschpatrol/chagent).

## [Unreleased]

### Maintenance

- Update Vite to `^8.4.6` and nodemon to `^3.1.15`.
- Include the `.ts` extension in the local plugin import so Vite's native config loader can resolve it.

## [0.4.0] - 2026-12-04

### Maintenance

- Update the Vite development dependency to `^8.4.1`.

## [0.3.0] - 2026-12-03

### Maintenance

- Update Vite to `^8.4.0` and move the secure WebSocket settings for `localhost` from the deprecated `server.hmr` fields to `server.ws` ([#3](https://github.com/kitschpatrol/unplugin-aphex/pull/3)).

## [0.2.5] - 2026-11-02

### Maintenance

- Update Vite to `^8.3.5` and `vite-plugin-inspect` to `^12.1.0`.

## [0.2.4] - 2026-10-07

### Maintenance

- Update the Vite development dependency to `^8.3.3`.

## [0.2.3] - 2026-08-25

### Changed

- Let Vite use the configured browser when opening the playground automatically, removing the Chromium override.

### Maintenance

- Raise the playground's minimum Node.js version from 22.16.0 to 24.16.0 and upgrade to Vite 8, `vite-plugin-inspect` 12, and `vite-plugin-mkcert` 2.

## [0.2.2] - 2026-05-16

No notable changes.

## [0.2.1] - 2026-04-29

No notable changes.

## [0.2.0] - 2026-04-27

### Maintenance

- Simplify the static import demo by removing commented-out dynamic import and virtual loader experiments and redundant page separators.

## [0.1.0] - 2026-04-22

### Added

- Add a local Vite playground that displays two photos imported from Photos.app with `~aphex/` and logs their resolved URLs.
- Open the playground in Chromium over HTTPS with hot reloading and a link to Vite Inspect for examining module transformations.
- Enable verbose logging and reuse cached exports without checking Photos.app for changes. Production builds prune unused images from the cache.

### Documentation

- Add a README introducing the playground as a local environment for evaluating Unplugin Aphex.

### Maintenance

- Set up Vite 7 development and build scripts, TypeScript client declarations, and a Node.js requirement of `>=22.16.0`. Use nodemon to restart Vite when the plugin source changes.

[Unreleased]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.4.0...HEAD
[0.1.0]: https://github.com/kitschpatrol/unplugin-aphex/releases/tag/v0.1.0
[0.2.0]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.1.0...v0.2.0
[0.2.1]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.0...v0.2.1
[0.2.2]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.1...v0.2.2
[0.2.3]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.2...v0.2.3
[0.2.4]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.3...v0.2.4
[0.2.5]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.4...v0.2.5
[0.3.0]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.5...v0.3.0
[0.4.0]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.3.0...v0.4.0
