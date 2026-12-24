import type { ComponentPropsWithRef } from "react";
import styles from "./Separator.module.css";

export type SeparatorProps = ComponentPropsWithRef<"hr">;

/** A thematic break between sections. A native <hr>: announced as a separator. */
export function Separator({ className, ...props }: SeparatorProps) {
  return <hr {...props} className={[styles.root, className].filter(Boolean).join(" ")} />;
}
