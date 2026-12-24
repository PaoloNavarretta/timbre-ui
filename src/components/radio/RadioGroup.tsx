import { useId } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { ErrorIcon } from "../../icons/ErrorIcon";
import { RadioGroupContext } from "./RadioGroupContext";
import styles from "./Radio.module.css";

export interface RadioGroupProps extends Omit<ComponentPropsWithRef<"fieldset">, "name"> {
  /** The question the options answer. Screen readers read it before each option. */
  legend: ReactNode;
  /** Name shared by every radio in the group, sent with the form. Generated when omitted. */
  name?: string;
  /** Help text shown under the legend. */
  description?: ReactNode;
  /** Error message shown under the options, linked to the group. */
  error?: ReactNode;
}

export function RadioGroup({
  legend,
  name,
  description,
  error,
  className,
  children,
  "aria-describedby": ariaDescribedBy,
  ...props
}: RadioGroupProps) {
  const generatedId = useId();
  const descriptionId = `${generatedId}-description`;
  const errorId = `${generatedId}-error`;

  // The app's own description first, then ours. Empty list: no attribute at all.
  const describedBy =
    [ariaDescribedBy, description && descriptionId, error && errorId].filter(Boolean).join(" ") ||
    undefined;

  return (
    // A native fieldset: the legend names the group, and `disabled` here disables every radio.
    <fieldset
      {...props}
      className={[styles.group, className].filter(Boolean).join(" ")}
      aria-describedby={describedBy}
      data-invalid={error ? "" : undefined}
    >
      <legend className={styles.legend}>{legend}</legend>
      {description && (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      )}
      <RadioGroupContext value={{ name: name ?? generatedId }}>
        <div className={styles.options}>{children}</div>
      </RadioGroupContext>
      {error && (
        <p id={errorId} className={styles.error}>
          <ErrorIcon size={16} className={styles.icon} />
          {error}
        </p>
      )}
    </fieldset>
  );
}
