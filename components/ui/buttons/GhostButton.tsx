import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

import styles from "./GhostButton.module.scss";

type Base = {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  block?: boolean;
  chip?: boolean;
  className?: string;
};

type AsButton = Base &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AsLink = Base &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type GhostButtonProps = AsButton | AsLink;

function buildClassName(
  size: "sm" | "md" | "lg",
  block: boolean,
  chip: boolean,
  className?: string,
) {
  return [styles.root, styles[size], block ? styles.block : null, chip ? styles.chip : null, className]
    .filter(Boolean)
    .join(" ");
}

export function GhostButton(props: GhostButtonProps) {
  const { children, size = "md", block = false, chip = false, className, ...rest } = props;
  const cls = buildClassName(size, block, chip, className);

  if ("href" in props && typeof props.href === "string") {
    const { href, ...aProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={href} className={cls} {...aProps}>
        {children}
      </a>
    );
  }

  const btnProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={btnProps.type ?? "button"} className={cls} {...btnProps}>
      {children}
    </button>
  );
}
