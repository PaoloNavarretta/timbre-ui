import type { ComponentPropsWithRef } from "react";
import styles from "./Text.module.css";

export interface TextProps extends ComponentPropsWithRef<"p"> {
  /** The look, from the type scale. */
  size?: "body-lg" | "body" | "body-sm" | "caption";
  /** `muted` for secondary text: hints, captions, metadata. */
  tone?: "default" | "muted";
}

/** A paragraph in one of the body styles of the type scale. */
export function Text({ size = "body", tone = "default", className, ...props }: TextProps) {
  return (
    <p
      {...props}
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-size={size}
      data-tone={tone}
    />
  );
}
