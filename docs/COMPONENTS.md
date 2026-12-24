# Component contracts

All eight components can be installed selectively. Their JSON Schemas are the source of truth. Extra properties are rejected. Required labels serve as visible text or accessible names, depending on the component.

| Component | Required data | Optional data and behavior |
| --- | --- | --- |
| [Button](../components/button/button.json) | `label` | `variant` (`primary`, `secondary`, `outline`, `ghost`), `size` (`sm`, `md`, `lg`), `disabled`, `type` (`button`, `submit`, `reset`), `href`, `icon`, `iconPosition` (`start`, `end`) and `iconOnly`. With `href` it renders a link, subject to the schema's URL rules. Icon-only buttons require `icon` and use `label` as the accessible name. The catalog requires Icon. |
| [Icon](../components/icon/icon.json) | `name` (`arrow-right`, `check`, `close`, `menu`, `plus`, `search`) | `size` (`sm`, `md`, `lg`), `color` (`inherit`, `primary`, `muted`) and `label`. It is decorative when no label is supplied. |
| [Input](../components/input/input.json) | `id`, `name`, `label` | `required`, `disabled`, `readonly`, `help`, `invalid`, `error`, `placeholder`, `autocomplete`, string or numeric `value`, and `type` (`text`, `email`, `password`, `number`, `tel`, `url`, `date`, `search`). |
| [Textarea](../components/textarea/textarea.json) | `id`, `name`, `label` | `required`, `disabled`, `readonly`, `help`, `invalid`, `error`, `placeholder`, string `value` and positive integer `rows`. |
| [Select](../components/select/select.json) | `id`, `name`, `label`, `options` | `required`, `disabled`, `help`, `invalid`, `error` and string `value`. Provide at least one option. Each option requires string `value` and nonblank `label` and can be `disabled`. |
| [Checkbox](../components/checkbox/checkbox.json) | `id`, `name`, `label`, string `value` | `required`, `disabled`, `checked`. Uses a native checkbox. |
| [Radio](../components/radio/radio.json) | `id`, `name`, `label`, string `value` | `required`, `disabled`, `checked`. Use the same `name` and distinct `id` values for radios in a group. |
| [Slider](../components/slider/slider.json) | `label`, `slides` | `pagination`, `showPosition`, `previousLabel`, `nextLabel`, `paginationLabel`. The catalog requires Button, which requires Icon. [Slide data](#slider) |

Use unique HTML `id` values for form labels and their controls. These HTML IDs use the component schema's rules and differ from the Core component and file-instance IDs described below.

## Core composition

- **File-backed instances.** `{{ component('button', 'contact') }}` reads `data/pages/<page>/components/contact.json`. Core validates the data against the registered component before rendering. Component and file-instance IDs start with a lowercase ASCII letter, followed by lowercase letters or digits and optional hyphen-separated groups.
- **Direct child data.** `{{ component('icon', {name: 'arrow-right', size: 'sm'}, 'contact-icon') }}` passes an explicit object and a nonempty string key that must be unique in the current render scope. Core validates this data and collects nested component resources as it does for file-backed calls.
- **Isolated Twig partials.** Use an include with `only` and explicitly pass any context it needs. An include renders markup. Use `component()` for a registered component whose data and resources Core should manage. Slider includes its slide partials with `only` and supplies no slide data to the partial.

## Slider

Each slide contains either a `component` and `instance` pair or a `partial` path to a Twig file under `layouts/`. The pair references a registered component and its page-local data file. Both IDs must match `^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`. A partial may render its own markup or call other components. For example, put the following in `data/pages/<page>/components/featured.json` and render it with `{{ component('slider', 'featured') }}`:

```json
{
  "label": "Featured content",
  "pagination": true,
  "slides": [
    { "component": "button", "instance": "contact" },
    { "partial": "layouts/featured-copy.tpl" }
  ]
}
```

An empty array renders no slider. One slide renders without navigation. With multiple slides, each snap position shows one slide at the available width. When the track has focus, Left and Right move between slides and Home and End go to the ends. Interactive content inside a slide keeps its own keyboard behavior. Native touch scrolling also works without JavaScript. After JavaScript starts, arrows and optional pagination replace the visible scrollbar. Reduced motion disables smooth scrolling.

Pagination and the visible position counter are optional. The counter remains accessible to assistive technology when visually hidden. Control labels can be localized through the schema. Projects can position `.sk-slider__controls` relative to `.sk-slider` in their own CSS.
