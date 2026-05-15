import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

import styles from "./SecondaryButton.module.scss";

type Base = {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  block?: boolean;
  tone?: "neutral" | "violet";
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

export type SecondaryButtonProps = AsButton | AsLink;

function buildClassName(
  size: "sm" | "md" | "lg",
  block: boolean,
  tone: "neutral" | "violet",
  className?: string,
) {
  return [
    styles.root,
    styles[size],
    block ? styles.block : null,
    tone === "violet" ? styles.toneViolet : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function SecondaryButton(props: SecondaryButtonProps) {
  const {
    children,
    size = "md",
    block = false,
    tone = "neutral",
    className,
    ...rest
  } = props;

  const cls = buildClassName(size, block, tone, className);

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
