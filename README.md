# Shorty Starter Kit 0.2.1

**From essential UI components to responsive websites.**

![Eight editable UI components from Shorty Starter Kit used to create a custom responsive website for desktop and mobile devices.](docs/assets/shorty-starter-kit-overview.svg)

A starting point for Shorty projects built from scratch. The kit provides editable Twig, SCSS, JSON data contracts and examples for Button, Icon, Input, Textarea, Select, Checkbox, Radio and Slider. Shorty Core provides the CLI, shared CSS Grid Foundation, Component Page, Inspector and static build. The Figma Importer is a separate workflow for projects that start with a prepared design. [Shorty Core](https://github.com/francisweber/Shorty-Core) · [Shorty Figma Importer](https://github.com/francisweber/Shorty-Figma-Importer)

## Install

You need Git with HTTPS access to GitHub, Node.js 24 or later, npm 10.2.0 or later and a running Docker Engine. This Starter Kit targets public Shorty Core 2.2.0 at the exact install commit below. [Pinned Core source](https://github.com/francisweber/Shorty-Core/commit/cf8ce51e8b3c9bf7b135e9b4502effd531ccb7e5)

Run these steps from a parent directory where `my-shorty-site` and `Shorty-Starter-Kit` are available as new directory names:

```sh
core_bootstrap="$(mktemp -d)"
git clone --no-checkout https://github.com/francisweber/Shorty-Core.git "$core_bootstrap"
git -C "$core_bootstrap" checkout --detach cf8ce51e8b3c9bf7b135e9b4502effd531ccb7e5
git clone https://github.com/francisweber/Shorty-Starter-Kit.git Shorty-Starter-Kit
mkdir my-shorty-site
node "$core_bootstrap/bin/shorty.js" init my-shorty-site
cd my-shorty-site
npm ci
npm exec -- shorty image build
```

Set `site.url` in `shorty.config.json` to your site's canonical absolute HTTP(S) base URL before validating, serving or building.

Preview the complete installation plan with `--dry-run`, then choose either a selection or the whole kit:

```sh
npm exec -- shorty install starter-kit --source ../Shorty-Starter-Kit --all --dry-run

# Select Slider. Shorty also selects Button and Icon.
npm exec -- shorty install starter-kit --source ../Shorty-Starter-Kit --components slider

# Or install all eight components.
npm exec -- shorty install starter-kit --source ../Shorty-Starter-Kit --all
```

The installer copies editable sources into your project once and initializes the eligible Core design-value files. It reports conflicts and skips components whose dependencies cannot be installed or reused. Existing project files and custom values are protected. Updates are manual. [Installation and compatibility details](docs/ARCHITECTURE.md)

## Preview and build

```sh
npm exec -- shorty validate
npm exec -- shorty serve 3000
```

Open the Component Page to try examples and use the Inspector to switch widths, toggle visibility and inspect the project grid when a grid marker is available. [Component Page](http://127.0.0.1:3000/components.html)

Stop the dev server before building. The regular production build writes static output to `dist/` by default. A fresh Core project builds `index.html` and `404.html`. Existing custom page paths still work. Use `--component-css` to also export CSS for rendered components with styles, including nested components. Use `--format json` for a machine-readable build report with the actual component types rendered on each page. The two options can be combined.

```sh
npm exec -- shorty build
npm exec -- shorty build --component-css
```

The production build excludes the generated Component Page, Inspector and development-only assets. [Component contracts](docs/COMPONENTS.md) · [Roadmap](docs/ROADMAP.md) · [Local test procedure](tests/README.md)

## License and asset provenance

The Starter Kit is available under the MIT License. Keep its copyright and license notice with copies or substantial portions you distribute, including sources copied into your project. The installer copies component resources, so retain a copy of the license with those sources. [MIT License](LICENSE)

The kit uses system fonts and inline SVG icons and bundles no font files or JavaScript libraries. Core build dependencies retain their own licenses. [Core third-party notices](https://github.com/francisweber/Shorty-Core/blob/cf8ce51e8b3c9bf7b135e9b4502effd531ccb7e5/THIRD-PARTY-NOTICES.md) · [Figma Importer rights guide](https://github.com/francisweber/Shorty-Figma-Importer/blob/main/docs/RIGHTS.md)

The six inline SVG icons (arrow-right, check, close, menu, plus and search) were generated with OpenAI Codex for this Starter Kit, according to the project owner. [Icon template](components/icon/icon.tpl)

The two slider preview images, `slider-coast.png` and `slider-dunes.png`, were generated for this Starter Kit by a local Python script written with Codex. The script draws both illustrations from mathematical shapes and solid colors. A rerun of the script recovered from the development log produced byte-for-byte identical PNGs. [Coast illustration](assets/preview/slider-coast.png) · [Dunes illustration](assets/preview/slider-dunes.png)
