import type { ButtonHTMLAttributes } from "react";

import styles from "./PrimaryButton.module.scss";

export type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: "sm" | "md" | "lg";
  block?: boolean;
};

export function PrimaryButton({
  size = "md",
  block = false,
  className,
  type = "button",
  children,
  ...props
}: PrimaryButtonProps) {
  const classes = [styles.root, styles[size], block ? styles.block : null, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...props}>
      <span className={styles.inner}>{children}</span>
    </button>
  );
}
