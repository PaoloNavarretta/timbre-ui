import { useId } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { SearchIcon } from "../../icons/SearchIcon";
import styles from "./SearchField.module.css";

export interface SearchFieldProps extends Omit<
  ComponentPropsWithRef<"input">,
  "className" | "type"
> {
  /** Label. It is the accessible name even when hidden. */
  label: ReactNode;
  /** Hides the label visually, when the search icon and the page make the purpose clear. */
  hideLabel?: boolean;
  /** Class for the outer wrapper (label and field), for layout. */
  className?: string;
}

export function SearchField({
  label,
  hideLabel = false,
  className,
  id,
  ...props
}: SearchFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={[styles.root, className].filter(Boolean).join(" ")}>
      <label className={hideLabel ? styles.hidden : styles.label} htmlFor={inputId}>
        {label}
      </label>
      <div className={styles.control}>
        <SearchIcon className={styles.icon} />
        {/* type="search": the role "searchbox", a clear button in some browsers, Escape to clear. */}
        <input {...props} id={inputId} className={styles.input} type="search" />
      </div>
    </div>
  );
}
