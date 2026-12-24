import { useCallback, useEffect, useId, useRef } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import styles from "./Checkbox.module.css";

export interface CheckboxProps extends Omit<ComponentPropsWithRef<"input">, "className" | "type"> {
  /** Visible label. It also becomes the accessible name of the input. */
  label: ReactNode;
  /** Help text shown under the label. Screen readers read it after the name. */
  description?: ReactNode;
  /** Error message shown under the label. When set, the input is marked invalid. */
  error?: ReactNode;
  /**
   * Shows a dash instead of a tick: "some of the options below are selected".
   * Screen readers announce it as mixed. A click clears it in the browser,
   * so a controlled app sets it back to `false` in `onChange`.
   */
  indeterminate?: boolean;
  /** Class for the outer wrapper (box, label and messages), for layout. */
  className?: string;
}

export function Checkbox({
  label,
  description,
  error,
  indeterminate = false,
  className,
  id,
  // Renamed because a name with a hyphen cannot be a variable.
  "aria-describedby": ariaDescribedBy,
  ref,
  ...props
}: CheckboxProps) {
  // Same ids as TextField: one per Checkbox, unless the app passes its own.
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;
  const errorId = `${inputId}-error`;

  // The app's own description first, then ours. Empty list: no attribute at all.
  const describedBy =
    [ariaDescribedBy, description && descriptionId, error && errorId].filter(Boolean).join(" ") ||
    undefined;

  // Indeterminate is not an HTML attribute: it exists only as a property of the
  // input element, so it is set from JavaScript after every change of the prop.
  const inputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  // One ref for both: ours (for indeterminate) and the app's, which can be
  // a function or an object.
  const setInputRef = useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof ref === "function") {
        return ref(node);
      }
      if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );

  return (
    <div
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-invalid={error ? "" : undefined}
    >
      {/* Description and error stay outside the label: inside, they would become part of the name. */}
      <label className={styles.label}>
        <input
          {...props}
          ref={setInputRef}
          id={inputId}
          className={styles.input}
          type="checkbox"
          aria-describedby={describedBy}
          aria-invalid={error ? true : props["aria-invalid"]}
        />
        {label}
      </label>
      {description && (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          {/* src/docs/assets/icons/error.svg. Decorative: the message already says it all. */}
          <svg
            className={styles.icon}
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 8v4.5" />
            <circle cx="12" cy="15.75" r="1.1" fill="currentColor" stroke="none" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
