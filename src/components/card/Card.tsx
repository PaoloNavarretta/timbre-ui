import type { ComponentPropsWithRef } from "react";
import styles from "./Card.module.css";

export type CardProps = ComponentPropsWithRef<"div">;

/** A surface that groups related content. Plain `<div>`: the content brings its own headings. */
export function Card({ className, ...props }: CardProps) {
  return <div {...props} className={[styles.root, className].filter(Boolean).join(" ")} />;
}
