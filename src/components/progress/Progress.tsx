import { useId } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import styles from "./Progress.module.css";

export interface ProgressProps extends Omit<ComponentPropsWithRef<"progress">, "className"> {
  /** Visible label: what is progressing. It also becomes the accessible name. */
  label: ReactNode;
  /** Shows the percentage next to the label. Ignored while the progress is indeterminate. */
  showValue?: boolean;
  /** Class for the outer wrapper (label, value and bar), for layout. */
  className?: string;
}

export function Progress({
  label,
  value,
  max = 100,
  showValue = false,
  className,
  id,
  ...props
}: ProgressProps) {
  const generatedId = useId();
  const progressId = id ?? generatedId;
  // Without a value the bar is indeterminate: something is happening, but how much is unknown.
  const percent = typeof value === "number" ? Math.round((value / Number(max)) * 100) : undefined;

  return (
    <div className={[styles.root, className].filter(Boolean).join(" ")}>
      <div className={styles.header}>
        {/* A <progress> is labelable: the label becomes its accessible name. */}
        <label className={styles.label} htmlFor={progressId}>
          {label}
        </label>
        {showValue && percent !== undefined && (
          <span className={styles.value} aria-hidden="true">
            {percent}%
          </span>
        )}
      </div>
      <progress {...props} id={progressId} className={styles.bar} value={value} max={max} />
    </div>
  );
}
