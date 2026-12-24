import { useId } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import styles from "./Switch.module.css";

export interface SwitchProps extends Omit<ComponentPropsWithRef<"input">, "className" | "type"> {
  /** Visible label. It also becomes the accessible name of the switch. */
  label: ReactNode;
  /** Help text shown under the label. Screen readers read it after the name. */
  description?: ReactNode;
  /** Class for the outer wrapper (switch, label and description), for layout. */
  className?: string;
}

export function Switch({
  label,
  description,
  className,
  id,
  "aria-describedby": ariaDescribedBy,
  ...props
}: SwitchProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;

  // The app's own description first, then ours. Empty list: no attribute at all.
  const describedBy =
    [ariaDescribedBy, description && descriptionId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={[styles.root, className].filter(Boolean).join(" ")}>
      <label className={styles.label}>
        {/* A real checkbox, announced as a switch ("on" / "off"): click, Space and forms come from the browser. */}
        <input
          {...props}
          id={inputId}
          className={styles.input}
          type="checkbox"
          role="switch"
          aria-describedby={describedBy}
        />
        {label}
      </label>
      {description && (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      )}
    </div>
  );
}
