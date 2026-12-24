import { useId } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { ErrorIcon } from "../../icons/ErrorIcon";
import styles from "./Textarea.module.css";

export interface TextareaProps extends Omit<ComponentPropsWithRef<"textarea">, "className"> {
  /** Visible label. It also becomes the accessible name of the textarea. */
  label: ReactNode;
  /** Help text shown under the textarea. Screen readers read it after the name. */
  description?: ReactNode;
  /** Error message shown under the textarea. When set, it is marked invalid. */
  error?: ReactNode;
  /** Class for the outer wrapper (label, textarea and messages), for layout. */
  className?: string;
}

// The same structure as TextField: see TextField.tsx for the reasons behind each line.
export function Textarea({
  id,
  label,
  description,
  error,
  className,
  rows = 3,
  "aria-describedby": ariaDescribedBy,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const descriptionId = `${textareaId}-description`;
  const errorId = `${textareaId}-error`;

  const describedBy =
    [ariaDescribedBy, description && descriptionId, error && errorId].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-invalid={error ? "" : undefined}
    >
      <label className={styles.label} htmlFor={textareaId}>
        {label}
      </label>
      <textarea
        {...props}
        rows={rows}
        className={styles.input}
        id={textareaId}
        aria-describedby={describedBy}
        aria-invalid={error ? true : props["aria-invalid"]}
      />
      {description && (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          <ErrorIcon size={16} className={styles.icon} />
          {error}
        </p>
      )}
    </div>
  );
}
