# 0013. Switch on a checkbox

- **Status:** Accepted
- **Date:** 2026-12-24

## Context

The design system export draws the switch on a `<button role="switch" aria-checked>`. A button has no checked state of its own, so the component would have to keep one in React, implement `defaultChecked` and `onChange` by hand, and add a hidden input to take part in forms. Checkbox already solves all of this with a native input.

## Decision

- **A native `<input type="checkbox">` with `role="switch"`.** Screen readers announce "switch" and "on" or "off" instead of "checkbox" and "checked". ARIA in HTML allows this role on a checkbox.
- **The same API as Checkbox:** `label` (required), `description`, `checked`, `defaultChecked`, `onChange`, `name`, `ref` on the input, `className` on an outer wrapper. No internal state.
- **The look of the design system:** the track is the input with `appearance: none`, the thumb is its `::before`.

## Consequences

- Click on the label, the Space key and form submission come from the browser, like Checkbox.
- Enter does not toggle the switch, as on a checkbox. The ARIA Authoring Practices require Space and make Enter optional.
- The markup differs from the design system export; the styles and the behaviour for users do not.
