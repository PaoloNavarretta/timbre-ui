import type { ComponentPropsWithRef } from "react";
import styles from "./Spinner.module.css";

export interface SpinnerProps extends ComponentPropsWithRef<"span"> {
  /** What is loading, read by screen readers. Not visible. */
  label?: string;
  /** Diameter: 16, 20 or 24 pixels. */
  size?: "sm" | "md" | "lg";
}

export function Spinner({ label = "Loading", size = "md", className, ...props }: SpinnerProps) {
  return (
    // role="status": screen readers announce the label when the spinner appears,
    // without moving the focus.
    <span
      role="status"
      {...props}
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-size={size}
    >
      <span className={styles.circle} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </span>
  );
}
