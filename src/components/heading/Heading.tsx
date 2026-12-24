import type { ComponentPropsWithRef } from "react";
import styles from "./Heading.module.css";

export interface HeadingProps extends ComponentPropsWithRef<"h1"> {
  /** The element, h1 to h6: it decides the outline of the page for screen readers. */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  /** The look, from the type scale. Defaults: display for h1, title for h2, heading below. */
  size?: "display" | "title" | "heading";
}

const defaultSizes = {
  1: "display",
  2: "title",
  3: "heading",
  4: "heading",
  5: "heading",
  6: "heading",
} as const;

export function Heading({ level, size, className, ...props }: HeadingProps) {
  // The level and the look are separate: an h2 can look small in a sidebar.
  const Tag = `h${level}` as const;

  return (
    <Tag
      {...props}
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-size={size ?? defaultSizes[level]}
    />
  );
}
