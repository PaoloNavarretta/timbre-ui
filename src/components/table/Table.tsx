import type { ComponentPropsWithRef } from "react";
import styles from "./Table.module.css";

export type TableProps = ComponentPropsWithRef<"table">;

/**
 * Timbre's styles for a native <table>. Write caption, thead, tbody, th and td
 * as usual: the browser keeps the table semantics screen readers rely on.
 */
export function Table({ className, ...props }: TableProps) {
  return <table {...props} className={[styles.root, className].filter(Boolean).join(" ")} />;
}
