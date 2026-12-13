"use client";

import { AnchorHTMLAttributes } from "react";
import { useTransition } from "./TransitionProvider";

export function TransitionLink({
  href,
  children,
  className,
  external,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { go } = useTransition();

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        go(href);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}