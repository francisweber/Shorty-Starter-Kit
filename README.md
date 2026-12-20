# Shorty Starter Kit

Shorty Starter Kit gives new Shorty projects a set of reusable UI components and design values. Start with Button, Icon, Input, Textarea, Select, Checkbox, Radio, and Slider. Each component comes with editable Twig templates, SCSS, a JSON data contract, and representative examples.

[Shorty Core](https://github.com/francisweber/Shorty-Core) provides the CLI, shared CSS Grid foundation, Component Page, Inspector, and static build. The Starter Kit is a starting point for projects built from scratch. The [Shorty Figma Importer](https://github.com/francisweber/Shorty-Figma-Importer) is a separate workflow for projects that start with a prepared Figma capture and reviewed mappings.

## Install

Set up a project using the [public Core Quick Start](https://github.com/francisweber/Shorty-Core#quick-start-shorty-200). This Starter Kit is verified with Shorty Core 2.0.0 at commit [`d8945c6`](https://github.com/francisweber/Shorty-Core/commit/d8945c69f9a0f3283aefbf5a23a39e92377c3747). Set `site.url` and build the pinned Docker image as described there.

Clone the Starter Kit into a directory next to your project. Run these commands from the project directory with Node.js 24+ and Docker running.

```sh
git clone https://github.com/francisweber/Shorty-Starter-Kit.git ../Shorty-Starter-Kit
npm exec -- shorty install starter-kit --source ../Shorty-Starter-Kit --components button,input
npm exec -- shorty validate
npm exec -- shorty serve 3000
```

The example installs Button and Input and selects Icon as a Button dependency. Use `--all` for all eight components or add `--dry-run` to review the plan before writing. The installer copies the selected sources once and initializes the design values in the Core Foundation. Project-owned styles and files are preserved. You can edit the installed sources in your project.

Open the [Component Page](http://127.0.0.1:3000/components.html) to review examples, project colors and typography, and the responsive preview. Stop the server and run `npm exec -- shorty build` for static output in `dist/`. The production build excludes the generated Component Page and its preview resources.

## Styling

The kit starts with a neutral palette, system typography, and readable interaction states. Define brand colors, corner radii, and other visual details in your project's styles. Installed sources and design values belong to the project. Later changes to the Starter Kit are adopted explicitly.

## Documentation

[Architecture](docs/ARCHITECTURE.md) · [Component inventory](docs/COMPONENTS.md) · [Roadmap](docs/ROADMAP.md)

The Slider is also available on its own using `--components slider`. The installer includes Button and its Icon dependency. See the [Slider contract](docs/COMPONENTS.md#slider) for use with project components and Twig partials. New components are added when projects need them. Native browser APIs and vanilla JavaScript are preferred, and frontend libraries remain a project choice.

## License

The Starter Kit is available under the [MIT License](LICENSE). Keep its copyright and license notice with copies or substantial portions you distribute, including sources copied into your project. The installer copies component resources, so retain a copy of the license with those sources.

The kit uses system fonts and inline SVG icons and bundles no font files or JavaScript libraries. [Core build dependencies](https://github.com/francisweber/Shorty-Core/blob/main/THIRD-PARTY-NOTICES.md) retain their own licenses. For designs and assets used through the importer, see the [Figma Importer rights guide](https://github.com/francisweber/Shorty-Figma-Importer/blob/main/docs/RIGHTS.md).

The six inline SVG icons in [the icon template](components/icon/icon.tpl) (arrow-right, check, close, menu, plus, and search) were generated with OpenAI Codex for this Starter Kit, according to the project owner.
