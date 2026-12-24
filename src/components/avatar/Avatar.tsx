import { useState } from "react";
import type { ComponentPropsWithRef } from "react";
import styles from "./Avatar.module.css";

export interface AvatarProps extends Omit<ComponentPropsWithRef<"span">, "children"> {
  /** The person's name: the accessible name, and the source of the initials. */
  name: string;
  /** Image URL. When it is missing or fails to load, the initials show instead. */
  src?: string;
  /** Diameter: 24, 32 or 40 pixels. */
  size?: "sm" | "md" | "lg";
}

// "Ada Lovelace" → "AL", "ada" → "A": the first letter of the first two words.
function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

export function Avatar({ name, src, size = "md", className, ...props }: AvatarProps) {
  // The only state: whether the image failed, so the initials can take its place.
  const [failed, setFailed] = useState(false);
  const showImage = src !== undefined && !failed;

  return (
    // role="img" with the name: one announcement ("Ada Lovelace, image"), image or initials.
    <span
      role="img"
      aria-label={name}
      {...props}
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-size={size}
    >
      {showImage ? (
        <img className={styles.image} src={src} alt="" onError={() => setFailed(true)} />
      ) : (
        <span className={styles.initials} aria-hidden="true">
          {initials(name)}
        </span>
      )}
    </span>
  );
}
