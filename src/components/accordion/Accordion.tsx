import type { ComponentPropsWithRef, ReactNode } from "react";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon";
import styles from "./Accordion.module.css";

export type AccordionProps = ComponentPropsWithRef<"div">;

/** A stack of collapsible sections. Put AccordionItem elements inside. */
export function Accordion({ className, ...props }: AccordionProps) {
  return <div {...props} className={[styles.root, className].filter(Boolean).join(" ")} />;
}

export interface AccordionItemProps extends Omit<ComponentPropsWithRef<"details">, "title"> {
  /** The visible summary: clicking it opens and closes the section. */
  title: ReactNode;
}

/**
 * One section, on native <details> and <summary>: the browser handles opening,
 * closing, the keyboard and the announcement ("expanded" / "collapsed").
 */
export function AccordionItem({ title, className, children, ...props }: AccordionItemProps) {
  return (
    <details {...props} className={[styles.item, className].filter(Boolean).join(" ")}>
      <summary className={styles.summary}>
        <span className={styles.title}>{title}</span>
        <ChevronDownIcon className={styles.chevron} />
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  );
}
