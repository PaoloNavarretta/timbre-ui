import { useId } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon";
import { ErrorIcon } from "../../icons/ErrorIcon";
import styles from "./Select.module.css";

export interface SelectProps extends Omit<ComponentPropsWithRef<"select">, "className"> {
  /** Visible label. It also becomes the accessible name of the select. */
  label: ReactNode;
  /** Help text shown under the select. Screen readers read it after the name. */
  description?: ReactNode;
  /** Error message shown under the select. When set, it is marked invalid. */
  error?: ReactNode;
  /** Class for the outer wrapper (label, select and messages), for layout. */
  className?: string;
}

// The same structure as TextField: see TextField.tsx for the reasons behind each line.
export function Select({
  id,
  label,
  description,
  error,
  className,
  children,
  "aria-describedby": ariaDescribedBy,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const descriptionId = `${selectId}-description`;
  const errorId = `${selectId}-error`;

  const describedBy =
    [ariaDescribedBy, description && descriptionId, error && errorId].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-invalid={error ? "" : undefined}
    >
      <label className={styles.label} htmlFor={selectId}>
        {label}
      </label>
      {/* A native <select>: the list of options, the keyboard and mobile pickers come from the browser. */}
      <div className={styles.control}>
        <select
          {...props}
          className={styles.input}
          id={selectId}
          aria-describedby={describedBy}
          aria-invalid={error ? true : props["aria-invalid"]}
        >
          {children}
        </select>
        <ChevronDownIcon className={styles.chevron} />
      </div>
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
