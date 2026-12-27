# Local release checks

Create a fresh project with the pinned public Core 2.2.0 and set its `site.url`. Use the setup steps in the main README, including `npm ci` and `shorty image build`. Set `STARTER_KIT` to the absolute path of the kit checkout you want to test. [Quickstart](../README.md#install)

## Installation and build

In a fresh test project, preview the plan, install the full kit and repeat the same installation. In a separate fresh project, select only Slider and check that Button and Icon are selected. For conflict checks use a disposable project with previously installed or deliberately modified files. Compare source checksums before and after each run and inspect the skip reasons. [Conflict behavior](../docs/ARCHITECTURE.md#installation-and-ownership)

```sh
npm exec -- shorty install starter-kit --source "$STARTER_KIT" --all --dry-run
npm exec -- shorty install starter-kit --source "$STARTER_KIT" --all
npm exec -- shorty install starter-kit --source "$STARTER_KIT" --all
npm exec -- shorty validate
npm exec -- shorty build
npm exec -- shorty build --component-css
npm exec -- shorty build --format json
npm exec -- shorty build --component-css --format json
```

Check that a fresh project builds `dist/index.html` and `dist/404.html`, and that its custom page paths remain intact. Check that the JSON report lists the component types each page actually renders, including nested components. Compare the output files byte for byte with and without `--format json` in each CSS mode.

To test per-component CSS, first render the desired components on a regular page. The flag exports CSS for rendered components, including nested ones. Check that the normal bundle is still present and that the production output excludes the Component Page, Inspector and preview assets. Repeat the production build after stopping the dev server to verify removal of stale development files.

## Browser checks

Copy the fixture into the disposable project and start the dev server. The fixture provides `/slider-check.html`. The kit installer provides examples on `/components.html`.

```sh
cp -R "$STARTER_KIT/tests/fixtures/slider/." .
npm exec -- shorty serve 8120
```

Open the Component Page in Chrome and inspect all eight components at 390, 768, 1200 and 1440 px. Use the Inspector to toggle visibility and the grid overlay. Check keyboard focus, native form states, long content and horizontal overflow in narrow containers.

Run the existing slider checks from a second terminal with Node.js 24 and Chrome. Set `SHORTY_CHROME_BIN` if Chrome is installed at a different location.

```sh
node "$STARTER_KIT/tests/slider-browser.cjs" http://127.0.0.1:8120
```

The script verifies empty, single and multiple slides, independent instances, narrow and wide layouts, navigation, focus, emulated touch, reduced motion and operation without JavaScript. For negative schema checks, edit a copy of a slider instance in the disposable project and run `shorty build`. Use valid registered component and instance IDs for the control case, then try changing each ID independently to an invalid value such as a leading digit. The build should reject invalid slide data.
