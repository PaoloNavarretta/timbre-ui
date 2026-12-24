import type { ComponentPropsWithRef } from "react";
import styles from "./Kbd.module.css";

export type KbdProps = ComponentPropsWithRef<"kbd">;

/** A key on the keyboard, inside a sentence: "Press M to unmute". */
export function Kbd({ className, ...props }: KbdProps) {
  return <kbd {...props} className={[styles.root, className].filter(Boolean).join(" ")} />;
}
