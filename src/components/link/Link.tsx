import type { ComponentPropsWithRef } from "react";
import { ExternalLinkIcon } from "../../icons/ExternalLinkIcon";
import styles from "./Link.module.css";

export interface LinkProps extends ComponentPropsWithRef<"a"> {
  /**
   * Opens the page in a new tab, with an icon and a hidden "(opens in a new tab)"
   * for screen readers, so the change of context is never a surprise.
   */
  external?: boolean;
}

export function Link({ external = false, className, children, ...props }: LinkProps) {
  return (
    <a
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      {children}
      {external && (
        <>
          <ExternalLinkIcon size={16} className={styles.icon} />
          <span className={styles.hidden}> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
}
