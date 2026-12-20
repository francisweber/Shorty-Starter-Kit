# Slider browser checks

Use an isolated Shorty project with its pinned Docker image and a configured `site.url`. From that project, install the Slider and the test fixture, then start the development server.

```sh
npm exec -- shorty install starter-kit --source "$STARTER_KIT" --components slider
cp -R "$STARTER_KIT/tests/fixtures/slider/." .
npm exec -- shorty serve 8120
```

Set `STARTER_KIT` to the absolute path of this checkout. The fixture provides `/slider-check.html`. The Starter Kit installer provides the slider examples on `/components.html`.

Run the browser checks from a second terminal with Node.js 24 and Chrome installed. On systems with a different Chrome executable, set `SHORTY_CHROME_BIN` to its path.

```sh
node "$STARTER_KIT/tests/slider-browser.cjs" http://127.0.0.1:8120
```

The check covers empty, single and multiple slides, independent instances, narrow and wide layouts, navigation, focus, emulated touch, reduced motion and operation without JavaScript.
