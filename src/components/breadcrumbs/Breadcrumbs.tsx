import type { ComponentPropsWithRef, ReactNode } from "react";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon";
import { Link } from "../link";
import styles from "./Breadcrumbs.module.css";

export interface BreadcrumbItem {
  label: ReactNode;
  /** Where the crumb leads. The last item is the current page and is not a link. */
  href?: string;
}

export interface BreadcrumbsProps extends ComponentPropsWithRef<"nav"> {
  /** From the top level down to the current page, which comes last. */
  items: BreadcrumbItem[];
}

export function Breadcrumbs({
  items,
  className,
  "aria-label": ariaLabel = "Breadcrumb",
  ...props
}: BreadcrumbsProps) {
  return (
    // A navigation landmark with a name, so screen reader users can jump to it.
    <nav
      {...props}
      aria-label={ariaLabel}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      {/* An ordered list: screen readers announce "list, 3 items". */}
      <ol className={styles.list}>
        {items.map((item, index) => {
          const current = index === items.length - 1;

          return (
            <li key={index} className={styles.item}>
              {index > 0 && <ChevronRightIcon size={16} className={styles.separator} />}
              {current ? (
                <span aria-current="page" className={styles.current}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
