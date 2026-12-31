<!-- title -->

# @kitschpatrol/unplugin-aphex

<!-- /title -->

<!-- badges -->

[![NPM Package @kitschpatrol/unplugin-aphex](https://img.shields.io/npm/v/@kitschpatrol/unplugin-aphex.svg)](https://www.npmjs.com/package/@kitschpatrol/unplugin-aphex)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/license/mit)
[![CI](https://github.com/kitschpatrol/unplugin-aphex/actions/workflows/ci.yml/badge.svg)](https://github.com/kitschpatrol/unplugin-aphex/actions/workflows/ci.yml)

<!-- /badges -->

<!-- short-description -->

**Unplugin for module-style image imports from your macOS Photos.app library.**

<!-- /short-description -->

> [!WARNING]
>
> **This plugin's underlying [Apple Photos Export (Aphex) library](https://github.com/kitschpatrol/aphex) is still under development. The library, and this plugin, should not be considered suitable for general use until a 1.0 release.**
>
> This project is open-sourced as a curiosity and for my own convenience, but I suspect it's too niche to be of wide interest or utility. I don't currently plan to spend time adding features for more general use-cases.
>
> It won't work in CI pipelines. It can only target the system's active Photos.app library. It requires an Apple Silicon Mac. It has not been tested against iCloud Photos libraries.
>
> If you are looking for a proper Apple Photos.app mass-export or backup solution, **I highly recommend using [osxphotos](https://github.com/RhetTbull/osxphotos) instead**.

## Overview

This project wraps the [Aphex](https://github.com/kitschpatrol/aphex) Apple Photos Export library in a unified [unplugin](https://unplugin.unjs.io/) for integration with a range of bundlers and build pipelines (Vite, Rollup, etc.).

Aphex treats your Apple Photos.app library as a virtual file system, allowing you to import specific images by their album name / path from your JavaScript / TypeScript code via the `~aphex/` module prefix:

```ts
import photo from '~aphex/some-photos-album/img_1922.jpeg'

// In Vite dev mode, photo resolves to something like:
console.log(photo) // '/node_modules/.cache/aphex/img_1922-a1b2c3d4.jpeg'
```

Aphex uses `swift-render` for edited photos and for unedited RAW, PNG, PSD, and TIFF originals that have no transparency. The default PNG render preserves transparency in edited photos. PhotoKit copies the remaining originals, including JPEGs and images with transparency. If a render fails, the build fails with an error that names the photo, rather than retrying through the Photos.app export dialog. [Aphex export engines](https://github.com/kitschpatrol/aphex#export-engines)

This readme only covers the basics of using the build plugin; please see the [Aphex project readme](https://github.com/kitschpatrol/aphex) for more details on the underlying functionality and export options.

## Getting started

<!-- dependencies -->

### Dependencies

- [Node.js](https://nodejs.org/) 24.16.0 or newer (specifically `^24.16.0 || >=26.3.0`)
- Supported operating systems: macOS

<!-- /dependencies -->

Photos.app must be installed. Currently, only an `arm64` (Apple Silicon) build of the requisite native binary is provided by the bundled Aphex library.

Aphex uses ImageMagick to check originals for transparency, including when `processOptions` is `'disabled'`. The other Homebrew tools are used for post-processing and depend on the formats and operations you choose. [Aphex tool requirements](https://github.com/kitschpatrol/aphex#library-installation)

### Installation

#### 1. Install the plugin package

```bash
# Install ImageMagick and every tool the processing options can use.
brew install imagemagick oxipng webp libavif mozjpeg dssim ffmpeg

npm i -D @kitschpatrol/unplugin-aphex
```

#### 2. Add the plugin to your bundler's configuration file

<details open>
<summary>Vite</summary><br>

```ts
// Your vite.config.ts
import Aphex from '@kitschpatrol/unplugin-aphex/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [Aphex()],
})
```

<br></details>

<details>
<summary>Rollup</summary><br>

```ts
// Your rollup.config.js
import Aphex from '@kitschpatrol/unplugin-aphex/rollup'

export default {
  plugins: [Aphex()],
}
```

<br></details>

<details>
<summary>Rolldown</summary><br>

```ts
// Your rolldown.config.js
import Aphex from '@kitschpatrol/unplugin-aphex/rolldown'

export default {
  plugins: [Aphex()],
}
```

<br></details>

<details>
<summary>esbuild</summary><br>

```ts
import Aphex from '@kitschpatrol/unplugin-aphex/esbuild'
import { build } from 'esbuild'

build({
  bundle: true,
  entryPoints: ['src/main.ts'],
  // Set a loader for each image format you import
  loader: { '.jpeg': 'file', '.png': 'file' },
  outdir: 'dist',
  plugins: [Aphex()],
})
```

<br></details>

<details>
<summary>webpack</summary><br>

```js
// Your webpack.config.js
import Aphex from '@kitschpatrol/unplugin-aphex/webpack'

export default {
  /* ... */
  plugins: [Aphex()],
}
```

<br></details>

<details>
<summary>Rspack</summary><br>

```ts
// Your rspack.config.js
import Aphex from '@kitschpatrol/unplugin-aphex/rspack'

export default {
  /* ... */
  plugins: [Aphex()],
}
```

<br></details>

<details>
<summary>Rsbuild</summary><br>

```ts
// Your rsbuild.config.ts
import Aphex from '@kitschpatrol/unplugin-aphex/rsbuild'
import { defineConfig } from '@rsbuild/core'

export default defineConfig({
  plugins: [Aphex()],
})
```

<br></details>

<details>
<summary>Farm</summary><br>

```ts
// Your farm.config.js
import Aphex from '@kitschpatrol/unplugin-aphex/farm'

export default {
  plugins: [Aphex()],
}
```

<br></details>

<details>
<summary>Bun</summary><br>

```ts
import Aphex from '@kitschpatrol/unplugin-aphex/bun'

await Bun.build({
  entrypoints: ['src/main.ts'],
  outdir: 'dist',
  plugins: [Aphex()],
})
```

<br></details>

<details>
<summary>Astro</summary><br>

```ts
// Your astro.config.ts
import Aphex from '@kitschpatrol/unplugin-aphex/astro'
import { defineConfig } from 'astro/config'

export default defineConfig({
  integrations: [Aphex()],
})
```

Astro turns each imported photo into its own image metadata object, ready for the `<Image />` component. Leave `returnMetadata` disabled.

<br></details>

<details>
<summary>Nuxt</summary><br>

```ts
// Your nuxt.config.ts
export default defineNuxtConfig({
  aphex: {
    // plugin options here
  },
  modules: ['@kitschpatrol/unplugin-aphex/nuxt'],
})
```

<br></details>

#### 3. Configure TypeScript

_Required for TypeScript projects. Skip this step if you're using plain JavaScript._

Add the extension declarations to your [types](https://www.typescriptlang.org/tsconfig#types) in tsconfig.json:

```json
{
  "compilerOptions": {
    "types": ["@kitschpatrol/unplugin-aphex/client"]
  }
}
```

Alternatively, you can add a triple-slash package dependency directive to your global types file (e.g. `env.d.ts` or similar):

```ts
/// <reference types="@kitschpatrol/unplugin-aphex/client" />
```

This step should take care of errors like:

```sh
Cannot find module '~aphex/some-album/some-photo' or its corresponding type declarations.ts(2307)
```

#### 4. Notify ESLint (Optional)

If you use the [eslint-plugin-import-x](https://github.com/un-ts/eslint-plugin-import-x) plugin or similar, you may need to ignore the `~aphex/` module prefix in the [import-x/no-unresolved](https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.1/docs/rules/no-unresolved.md) rule in your ESLint config:

```json
{
  "rules": {
    "import-x/no-unresolved": ["error", { "ignore": ["^~aphex/"] }]
  }
}
```

#### 5. Install VS Code preview extension (Optional)

If you're using VS Code, an [extension](https://github.com/kitschpatrol/vscode-aphex-preview) is available to provide hover-previews for Aphex file paths:

Install the extension from the [Marketplace](https://marketplace.visualstudio.com/items?itemName=kitschpatrol.aphex-preview), or run the following in VS Code's command palette:

```sh
ext install kitschpatrol.aphex-preview
```

## Usage

Any module imports prefixed with `~aphex/` will be exported from Photos.app, processed, and cached to a project-local directory. By default, the import resolves to a string path to the exported image.

### Options

| Option                 | Type                                      | Default                         | Description                                                                                                                                                                                                       |
| ---------------------- | ----------------------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cacheDirectory`       | `string`                                  | `'./node_modules/.cache/aphex'` | Where exported images are stored.                                                                                                                                                                                 |
| `cacheMode`            | `'enabled' \| 'aggressive' \| 'disabled'` | `'enabled'`                     | `'enabled'` re-validates against Photos.app on each request, `'aggressive'` reuses the first cached image without re-checking (fastest, may go stale — good for dev), `'disabled'` forces a re-export every time. |
| `exportOptions`        | Aphex `ExportOptions` (partial)           | _sensible defaults_             | Forwarded to the underlying Aphex export pipeline.                                                                                                                                                                |
| `processOptions`       | Aphex `ProcessOptions` (partial)          | _sensible defaults_             | Resizing, color profile enforcement, etc. Forwarded to Aphex.                                                                                                                                                     |
| `interactiveSession`   | `boolean`                                 | `false`                         | Experimental: keep a single `aphex-swift` session alive across requests for higher throughput.                                                                                                                    |
| `maxConcurrentExports` | `number`                                  | `4`                             | Cap on parallel exports. Lower this if Photos.app or your system feels overloaded.                                                                                                                                |
| `pruneCacheOnBuild`    | `boolean`                                 | `false`                         | Delete files in `cacheDirectory` that weren't referenced by a production build. Skipped in dev (dev only sees imports for routes the user actually visits, so pruning would delete entries for unvisited pages).  |
| `returnMetadata`       | `boolean`                                 | `false`                         | Return a metadata object instead of a path string. See [Metadata mode](#metadata-mode) below.                                                                                                                     |
| `validateMetadata`     | `boolean`                                 | `false`                         | Require certain (currently non-configurable) metadata fields to be present in the source files.                                                                                                                   |
| `verbose`              | `boolean`                                 | `false`                         | Log per-export timing and cache decisions.                                                                                                                                                                        |

### Render settings

Set `exportOptions.swiftRenderOptions` to choose a render format, color profile, size limit, or background color. These settings apply to photos handled by `swift-render`. To render **every import** as a PNG up to 1200 pixels wide, including originals that PhotoKit would normally copy, use the following options.

```ts
Aphex({
  exportOptions: {
    engineOriginal: 'swift-render',
    engineOriginalAlpha: 'swift-render',
    swiftRenderOptions: { format: 'png', maxWidth: 1200 },
  },
  processOptions: 'disabled',
})
```

`processOptions: 'disabled'` keeps the file produced by the renderer. With processing enabled, Aphex can resize or convert that file again.

### Metadata mode

When `returnMetadata` is `true`, imports resolve to an object instead of a path:

```ts
import photo from '~aphex/some-photos-album/img_1922.jpeg'

console.log(photo)
// {
//   format: 'jpeg',           // ImageMimeType from @kitschpatrol/aphex
//   height: 1080,
//   src: 'img_1922-a1b2c3d4.jpeg',
//   width: 1620,
// }
```

This is useful for templating, srcset generation, or piping image dimensions into a layout system. The TypeScript ambient module declaration (`@kitschpatrol/unplugin-aphex/client`) types `~aphex/*` imports as `string | AphexImageResultMetadata`, so consumers must narrow the union at the call site.

### Cache directory contents

Alongside the exported images, a `.aphex-plugin-cache.json` file is written into `cacheDirectory`. It tracks which identifiers have been resolved to which files so subsequent runs can skip re-exporting unchanged assets. It's safe to delete (the plugin will rebuild it on the next run) and should not be checked into version control — keep `cacheDirectory` ignored in `.gitignore`.

With the default `cacheMode: 'enabled'`, the first build after upgrading from Aphex 0.1 re-exports referenced images with the new settings. If you use `'aggressive'`, run one build with `'enabled'` to refresh existing exports.

## Maintainers

[kitschpatrol](https://github.com/kitschpatrol)

<!-- contributing -->

## Contributing

[Issues](https://github.com/kitschpatrol/unplugin-aphex/issues) are welcome and appreciated.

Please open an issue to discuss changes before submitting a pull request. Unsolicited PRs are unlikely to be merged.

This repository uses [ksc](https://github.com/kitschpatrol/shared-config) to handle linting and formatting with the usual tools, plus [mdat](https://github.com/kitschpatrol/mdat) for readme placeholder expansion, and [chagent](https://github.com/kitschpatrol/chagent) to maintain the [changelog](changelog.md).

<!-- /contributing -->

## Disclaimer

This is an unofficial library and is not affiliated with or blessed by Apple Inc.

The plugin disables Aphex's `metadataOptions.syncToEdited` so metadata writes go only to exported files. Please back up your Photos.app library before using this tool.

This tool has _not_ been tested with iCloud-based Photos libraries.

<!-- license -->

## License

[MIT](license.txt) © [Eric Mika](https://ericmika.com)

<!-- /license -->
