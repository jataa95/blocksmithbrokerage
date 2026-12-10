import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowUpRight } from "./Reveal";

/**
 * Site-wide button: a pill whose label rolls up on hover while a fill rises
 * behind it, with the arrow in its own circular chip.
 *
 *  - solid:   ink pill, for the main action on light backgrounds
 *  - outline: hairline pill, for secondary actions on light backgrounds
 *  - light:   paper pill, for the main action on dark backgrounds or photos
 *  - glass:   frosted pill, for secondary actions on dark backgrounds
 */
export type ButtonVariant = "solid" | "outline" | "light" | "glass";

type Common = {
  children: string;
  variant?: ButtonVariant;
  size?: "md" | "sm";
  /** Hide the arrow chip (for actions that do not go anywhere, like "Clear filters"). */
  plain?: boolean;
  className?: string;
};

export function buttonClass({ variant = "solid", size = "md", plain = false, className = "" }: Omit<Common, "children">) {
  return `btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${plain ? "btn-plain" : ""} ${className}`;
}

/** The inside of a button, for elements that carry `buttonClass` themselves. */
export function ButtonInner({ children, plain = false }: { children: string; plain?: boolean }) {
  return (
    <>
      <span className="btn-label">
        <span className="btn-text" data-text={children}>
          {children}
        </span>
      </span>
      {!plain && (
        <span className="btn-chip" aria-hidden="true">
          <ArrowUpRight />
        </span>
      )}
    </>
  );
}

export function Button({
  href,
  children,
  variant,
  size,
  plain,
  className,
  ...rest
}: Common & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">) {
  const external = /^(mailto:|tel:|https?:)/.test(href);
  const cls = buttonClass({ variant, size, plain, className });
  if (external) {
    return (
      <a href={href} className={cls} {...(rest as ComponentProps<"a">)}>
        <ButtonInner plain={plain}>{children}</ButtonInner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      <ButtonInner plain={plain}>{children}</ButtonInner>
    </Link>
  );
}
