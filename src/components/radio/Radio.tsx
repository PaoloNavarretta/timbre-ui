import { use } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { RadioGroupContext } from "./RadioGroupContext";
import styles from "./Radio.module.css";

export interface RadioProps extends Omit<ComponentPropsWithRef<"input">, "className" | "type"> {
  /** Visible label. It also becomes the accessible name of the radio. */
  label: ReactNode;
  /** Class for the outer label (circle and text), for layout. */
  className?: string;
}

export function Radio({ label, className, ...props }: RadioProps) {
  // Inside a RadioGroup, the name comes from the group.
  const group = use(RadioGroupContext);

  return (
    <label className={[styles.root, className].filter(Boolean).join(" ")}>
      <input name={group?.name} {...props} className={styles.input} type="radio" />
      {label}
    </label>
  );
}
