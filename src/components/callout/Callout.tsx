import type { ComponentPropsWithRef } from "react";
import { ErrorIcon } from "../../icons/ErrorIcon";
import { InfoIcon } from "../../icons/InfoIcon";
import { SuccessIcon } from "../../icons/SuccessIcon";
import { WarningIcon } from "../../icons/WarningIcon";
import styles from "./Callout.module.css";

export interface CalloutProps extends ComponentPropsWithRef<"div"> {
  /** Meaning of the message. Sets the colour and the icon. */
  tone?: "info" | "success" | "warning" | "danger";
}

// One icon per tone. Decorative: the message itself says what happened.
const icons = {
  info: InfoIcon,
  success: SuccessIcon,
  warning: WarningIcon,
  danger: ErrorIcon,
};

export function Callout({ tone = "info", className, children, ...props }: CalloutProps) {
  const ToneIcon = icons[tone];

  return (
    <div {...props} className={[styles.root, className].filter(Boolean).join(" ")} data-tone={tone}>
      <ToneIcon className={styles.icon} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
