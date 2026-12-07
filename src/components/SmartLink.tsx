import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { Link } from "../types";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  link: Link;
  children?: ReactNode;
};

/**
 * Renders a content `Link`. External links open in a new tab and announce that to screen readers;
 * PDF links get the `download` attribute so the CV is saved rather than replacing the page.
 */
export function SmartLink({ link, children, ...rest }: Props) {
  const isPdf = link.href.endsWith(".pdf");

  return (
    <a
      href={link.href}
      hrefLang={link.hrefLang}
      download={isPdf ? "" : undefined}
      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children ?? link.label}
      {link.external && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}
