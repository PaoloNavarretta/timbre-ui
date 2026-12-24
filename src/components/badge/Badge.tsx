import type { ComponentPropsWithRef } from "react";
import styles from "./Badge.module.css";

export interface BadgeProps extends ComponentPropsWithRef<"span"> {
  /** Colour family. `neutral` for counts and plain labels, `danger` for problems. */
  tone?: "neutral" | "primary" | "sage" | "lavender" | "butter" | "sky" | "danger";
  /** Adds a small dot before the text, for live status ("Online", "Recording"). */
  dot?: boolean;
}

export function Badge({ tone = "neutral", dot = false, className, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-tone={tone}
      data-dot={dot ? "" : undefined}
    />
  );
}
