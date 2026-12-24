import { useId, useState } from "react";
import type { ChangeEvent, ComponentPropsWithRef, ReactNode } from "react";
import styles from "./Slider.module.css";

export interface SliderProps extends Omit<ComponentPropsWithRef<"input">, "className" | "type"> {
  /** Visible label. It also becomes the accessible name of the slider. */
  label: ReactNode;
  /** Shows the current value next to the label. */
  showValue?: boolean;
  /** Class for the outer wrapper (label, value and slider), for layout. */
  className?: string;
}

export function Slider({
  label,
  showValue = false,
  className,
  id,
  min = 0,
  max = 100,
  value,
  defaultValue,
  onChange,
  ...props
}: SliderProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  // Only for the number on screen when the app does not control the value.
  // The browser's own starting point is the middle of the range.
  const [uncontrolled, setUncontrolled] = useState(
    String(defaultValue ?? (Number(min) + Number(max)) / 2),
  );
  const shown = value !== undefined ? String(value) : uncontrolled;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setUncontrolled(event.target.value);
    onChange?.(event);
  }

  return (
    <div className={[styles.root, className].filter(Boolean).join(" ")}>
      <div className={styles.header}>
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
        {/* Hidden from screen readers: they read the value from the slider itself. */}
        {showValue && (
          <span className={styles.value} aria-hidden="true">
            {shown}
          </span>
        )}
      </div>
      {/* A native range: arrow keys, Home, End and Page Up/Down come from the browser. */}
      <input
        {...props}
        id={inputId}
        className={styles.input}
        type="range"
        min={min}
        max={max}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
      />
    </div>
  );
}
