# timbre-ui

## 0.3.0

### Minor Changes

Twenty-one new components, all built on native HTML elements.

**Form controls**

- `Switch`: an on/off setting that takes effect immediately, built on a native checkbox with `role="switch"`.
- `Radio` and `RadioGroup`: one choice from a few options, on a native fieldset and radio inputs.
- `Select`: a native select with label, description and error, in the Timbre field style.
- `Textarea`: a multi-line text field with label, description and error, like `TextField`.
- `Slider`: a native range input in the primary colour, with a label and an optional value.
- `SearchField`: a search input with an icon and a label that can be hidden.

**Content**

- `Heading`: h1 to h6 with the display, title and heading styles, level and look chosen apart.
- `Text`: a paragraph in the body styles of the type scale, with a muted tone.
- `Link`: an underlined link, with an `external` option that opens a new tab and says so to screen readers.
- `Kbd`: a keyboard key inside a sentence.
- `Separator`: a native `<hr>` in the line colour.
- `Card`: a surface that groups related content.
- `Table`: Timbre styles for a native table.
- `Accordion` and `AccordionItem`: collapsible sections on native `<details>` and `<summary>`.

**Feedback and status**

- `Callout`: an inline message in four tones (info, success, warning, danger), with a matching icon.
- `Badge`: a short status label in seven tones, with an optional dot.
- `Progress`: a native progress bar with a label, an optional percentage and an indeterminate state.
- `Spinner`: a loading indicator in three sizes, announced to screen readers with a hidden label.
- `Skeleton`: loading placeholders for text, rectangles and circles.
- `Avatar`: a round picture, with initials when the image is missing or fails.

**Navigation**

- `Breadcrumbs`: the path to the current page, as a named navigation landmark.

## 0.2.0

### Minor Changes

- Checkbox: new `description`, `error` and `indeterminate` props, a little more space between the box and its label. Breaking: `className` now goes on an outer wrapper that holds the label and the messages, no longer on the `<label>` itself.

## 0.1.2

### Patch Changes

- Button and TextField keep the `aria-disabled` and `aria-invalid` your app passes, unless `loading` or `error` set them. Icons named with `aria-labelledby` are announced instead of hidden. The package declares CSS as its only side effect, so bundlers can drop unused components.

## 0.1.1

### Patch Changes

- Checkbox: the tick stays visible in Windows high contrast (forced colours) mode, where the browser used to hide it.

## 0.1.0

### Minor Changes

- 946a0e6: First release of Timbre: Button, TextField, IconButton and Checkbox, plus 61 icons from `timbre-ui/icons`. Light and dark themes, tested against WCAG 2.2 AA.
