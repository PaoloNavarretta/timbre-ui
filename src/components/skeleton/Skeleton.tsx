import type { ComponentPropsWithRef } from "react";
import styles from "./Skeleton.module.css";

export interface SkeletonProps extends ComponentPropsWithRef<"span"> {
  /** `text` for a line of text, `rect` for an image or a card, `circle` for an avatar. */
  shape?: "text" | "rect" | "circle";
  /** Any CSS length. Defaults: full width for text and rect, 40px for circle. */
  width?: string | number;
  /** Any CSS length. Defaults: one line for text, 80px for rect, the width for circle. */
  height?: string | number;
}

/**
 * A grey placeholder shown while content loads. Hidden from screen readers:
 * mark the region that is loading with aria-busy instead.
 */
export function Skeleton({
  shape = "text",
  width,
  height,
  className,
  style,
  ...props
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      {...props}
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-shape={shape}
      style={{ width, height, ...style }}
    />
  );
}
