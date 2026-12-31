# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Entries are drafted with LLM assistance via [Chagent](https://github.com/kitschpatrol/chagent).

## [0.5.0] - 2026-12-31

### Added

- Add entry points for Rsbuild 1 and 2, Astro 4 through 7, and Bun.
- Support Rollup 5.

### Changed

- **Breaking:** Return the plugin function directly when a bundler entry point is loaded with `require()`. Remove `.default` from those calls.
- **Breaking:** Require TypeScript 5.6 or later for the bundler entry points' type declarations.
- **Breaking:** Limit package exports to the public entry points and `package.json`. Deep imports such as `@kitschpatrol/unplugin-aphex/dist/vite.js` no longer resolve.

### Fixed

- Fix esbuild builds failing to load exported images.
- Fix webpack builds ignoring cached photos when resolving imports before the cache finishes loading.
- Fix builds never exiting when `interactiveSession` is enabled in bundlers other than Vite, Rollup, and Rolldown.

### Documentation

- Expand the esbuild example to show how to enable bundling, set entry and output paths, and configure a file loader for each imported image format.
- Add configuration examples for Rsbuild, Bun, and Astro. Explain why `returnMetadata` should stay disabled when using Astro's `<Image />` component.
- Clarify that `AphexExport.initialize()` must be called before `exportPhoto()`, which now waits for initialization to finish.

### Maintenance

- Update runtime dependencies, including Aphex `^0.3.2` and Unplugin `^3.8.0`.
- Add shared tests for image and metadata imports in esbuild, Rollup, Rsbuild, and webpack. Run them in CI using cached photos without a Photos.app library.
- Add an Astro integration test to CI that checks the generated image metadata and the contents of the emitted image.
- Add file extensions to relative imports so Vite's native config loader can load `vitest.config.ts`. Enforce extensions with ESLint while exempting `~aphex/` imports.
- Configure tsdown to fail the build if it bundles a dependency.
- Update the bundler, Playwright, tsdown, Chagent, and shared configuration development dependencies.
- Update to pnpm 12.31.0. Move dependency build approvals to `allowBuilds`, allow esbuild builds, disable `core-js` builds, and limit release-age exemptions to Aphex 0.3.2.
- Add pnpm overrides to remove Farm 2's unused Vite 5 dependency and avoid vulnerable transitive development dependencies, including `minimatch`, `domutils`, and `css-what`.
- Move the ESLint 10 peer dependency exception for `eslint-plugin-jsx-a11y` to a pnpm override and remove the local changelog exclusions from ESLint and CSpell.
- Use `git merge-base --is-ancestor` to verify release tags against the default branch and update the GitHub release notes action to v3.0.1.
- Fetch the full Git history for scheduled dependency updates.
- Ignore local Cloudflare, Netlify, and Wrangler directories in Git.

## [0.4.0] - 2026-12-04

### Changed

- **Breaking:** Use Aphex `^0.3.0` and remove the automatic Photos.app export fallback. A failed native render now stops the build with an error that names the photo.

### Documentation

- Correct the Homebrew install command by removing `guetzli` and clarifying that the command installs ImageMagick and all optional processing tools.
- Document how native render failures surface in builds and remove the cache guidance for retrying approximate Photos.app exports.

### Maintenance

- Update the Rolldown, Rollup, and tsdown development dependencies.
- Update to pnpm 12.26.0. Move dependency build approvals to workspace `permissions`, enable tsdown skills, and limit release-age exemptions to Aphex 0.3.0.
- Update the GitHub Actions that sync repository metadata and open dependency update pull requests.

## [0.3.0] - 2026-12-03

### Added

- Configure the native renderer’s output format, color profile, size limits, and background color through `exportOptions.swiftRenderOptions`.

### Changed

- Use Aphex `^0.2.0` to render edited photos and opaque RAW, PNG, PSD, and TIFF originals with `swift-render`. The default PNG render preserves transparency in edits. PhotoKit copies other originals, and failed native renders retry through the Photos.app export dialog.
- **Breaking:** Require ImageMagick to check originals for transparency, including when `processOptions` is `'disabled'`.
- Re-export referenced images on the first build after upgrading from Aphex 0.1 in the default cache mode. Retry native rendering on the next request if the Photos.app fallback could only approximate the requested output.

### Fixed

- Report actual exported dimensions for resizable formats in `returnMetadata` mode, including when processing is disabled or an existing export is revalidated.
- Normalize export format names in `returnMetadata` mode, such as `jpg` to `jpeg`, and report an explicit error for unrecognized formats.
- Restrict build-time metadata writes to exported copies by disabling Aphex’s `syncToEdited` option.

### Documentation

- Explain how to configure native rendering and install the Homebrew tools each operation needs. Add an example that resizes every import and upgrade instructions for refreshing aggressive caches.
- Refresh the contributing guide’s pull request guidance and document chagent’s role in maintaining the changelog.

### Maintenance

- Update lognow to `^0.8.10` and declare `image-size` and `mrmime` as runtime dependencies for export metadata.
- Adopt chagent `^0.9.0` to generate the package changelog during release preparation, backfill earlier releases, and exclude the generated file from lint and spelling checks.
- Refresh development dependencies and pnpm 12.25.1, including shared-config 8.15, Farm 2, and bundler, build, and test tooling. Update pnpm’s release-age exemptions.
- Refresh GitHub Actions for CI setup, release notes and publication, repository metadata sync, and dependency-update pull requests.
- Add tests for default engine selection and rendered dimensions on export and revalidation. Increase the Node.js test timeout to 30 seconds for cold renders.

## [0.2.5] - 2026-11-02

### Fixed

- Require Unplugin `^3.7.0`, incorporating fixes for webpack, Rspack, esbuild, and Farm adapters.

### Maintenance

- Update runtime requirements to Aphex `^0.1.6`, lognow `^0.8.8`, and Node.js types `~24.13.6`.
- Refresh development dependencies and pnpm 12.16.1, including shared-config 8.14 and bundler, build, and test tooling.
- Build before lint/fix, use cross-platform cleanup through shx, move skill synchronization into pnpm configuration, and update install-script and ESLint peer policies.
- Move dependency-update automation to a monthly schedule, refresh workflow actions, and make link checks ignore loopback URLs and accept empty input.

## [0.2.4] - 2026-10-07

### Changed

- **Breaking:** Restrict supported Node.js versions to `^24.16.0 || >=26.3.0`.

### Fixed

- Warn when ExifTool shutdown fails instead of allowing teardown errors to fail the consumer's build.

### Documentation

- Generate the README's runtime requirements from package metadata, correcting the outdated Node.js requirement.

### Maintenance

- Refresh runtime dependency requirements, including Aphex `^0.1.5`, lognow `^0.8.5`, and Unplugin `^3.4.0`.
- Upgrade development tooling to pnpm 12, Vite 8, Vitest 5, and tsdown 0.23; refresh shared configuration and add contributor-skill synchronization.
- Mark bundler-plugin and Nuxt-module factory calls as pure for build tooling.
- Automate weekly dependency-update pull requests, pin release/metadata actions to commit SHAs, and correct error capture in website link checks.

## [0.2.3] - 2026-08-25

### Changed

- **Breaking:** Raise the minimum supported Node.js version to 24.16.0.

### Documentation

- Refresh npm and MIT license URLs in the README.

### Maintenance

- Refresh runtime dependency requirements, including Aphex `^0.1.3`, Unplugin `^3.3.0`, and lognow `^0.8.0`.
- Upgrade contributor tooling to shared-config 8 and TypeScript 6, refresh pnpm/development dependencies, adapt code to stricter linting, and add VS Code lint/fix tasks.
- Add scheduled link checks for repository Markdown and the project homepage.
- Refresh GitHub Actions, enable pnpm caching in CI, and validate release tags against the repository's default branch.

## [0.2.2] - 2026-05-16

### Changed

- **Breaking:** Raise the minimum supported Node.js version to 24.0.0.

### Maintenance

- Update runtime requirements to Aphex `^0.1.2`, lognow `^0.6.2`, and Node.js types `~24.0.15`.
- Refresh development dependencies, migrate to pnpm 11 and its `allowBuilds` configuration, and apply a 15-second timeout to all Node tests.
- Pass the npm authentication token directly to the publish command in the release script.

## [0.2.1] - 2026-04-29

### Changed

- Expand optional peer support to Nuxt 3/4, Rollup 3/4, Rspack 1/2, and Rolldown >=1.0.0-rc.1.

### Documentation

- Update the README's MIT license link.

### Maintenance

- Update the Aphex dependency requirement to `^0.1.1`.
- Refresh shared configuration and Nuxt development dependencies, and add Rspack and Rolldown development dependencies.

## [0.2.0] - 2026-04-27

### Added

- Add a `/nuxt` module that configures the Vite and webpack plugins through Nuxt's `aphex` configuration key.
- Add `AphexExport.getCachedResult()` to retrieve resolved results without triggering another export.
- Export `AphexImageResultMetadata`, `Options`, and `ResolvedOptions` from `/api`.
- Resolve prepopulated caches on unsupported hosts, skip native session setup, and provide actionable errors when an uncached image requires Apple Silicon macOS.

### Changed

- Report an explicit error when metadata for a virtual image module is missing.

### Removed

- **Breaking:** Remove the public `AphexExport.getAllExportedPaths()`, `getAssetFileName()`, and `readPhotoContent()` methods.

### Fixed

- Resolve Aphex from npm (`^0.1.0`) instead of a sibling filesystem dependency.
- Use processed output dimensions and format in metadata results, falling back to source dimensions and the file extension.
- Warn about unreadable or malformed persistent caches and rewrite malformed caches on the next save.

### Documentation

- Expand usage documentation with option defaults, metadata examples, cache-file guidance, production-only pruning behavior, and API lifecycle JSDoc.
- Correct Vite paths/configuration, the ESLint rule name, and required TypeScript setup instructions.
- Add Nuxt module configuration examples.
- Document installation of the optional VS Code hover-preview extension.

### Maintenance

- Load metadata modules from the existing resolved-result cache instead of maintaining a separate metadata map.
- Add build and lint CI on Linux, macOS, and Windows.
- Refresh development dependencies and pnpm, including Nuxt tooling and Playwright.

## [0.1.0] - 2026-04-22

### Added

- Import Photos.app images by album/path through `~aphex/`, with adapters for Vite, Rollup, Rolldown, esbuild, webpack, Rspack, and Farm.
- Configure Aphex export and image-processing options, optional metadata validation, and verbose export/cache logging.
- Support `returnMetadata` imports containing image format, dimensions, and a cache-relative `src`, with ambient TypeScript declarations through `/client`.
- Persist cache-relative image mappings in `.aphex-plugin-cache.json`, with configurable cache directories, `enabled`, `aggressive`, and `disabled` modes, and stale-entry cleanup.
- Optionally prune unused cached images after production builds while preserving the cache manifest.
- Limit concurrent exports to four by default, deduplicate concurrent requests, and optionally reuse an interactive Photos.app session.
- Expose `AphexExport` and `resolveOptions` through `/api` for programmatic exports, cache management, file access, and resource cleanup.
- Ship an ESM package with TypeScript declarations, requiring Node.js 22.18.0 or newer on Apple Silicon macOS.

### Documentation

- Document npm installation, bundler configuration, TypeScript and ESLint setup, optional Homebrew tools, and Photos.app platform/library limitations.

### Maintenance

- Establish tsdown builds, Node and browser tests, shared linting, and release/repository-metadata automation.

[0.1.0]: https://github.com/kitschpatrol/unplugin-aphex/releases/tag/v0.1.0
[0.2.0]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.1.0...v0.2.0
[0.2.1]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.0...v0.2.1
[0.2.2]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.1...v0.2.2
[0.2.3]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.2...v0.2.3
[0.2.4]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.3...v0.2.4
[0.2.5]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.4...v0.2.5
[0.3.0]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.2.5...v0.3.0
[0.4.0]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.3.0...v0.4.0
[0.5.0]: https://github.com/kitschpatrol/unplugin-aphex/compare/v0.4.0...v0.5.0
