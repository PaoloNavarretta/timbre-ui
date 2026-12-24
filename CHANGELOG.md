# timbre-ui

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
