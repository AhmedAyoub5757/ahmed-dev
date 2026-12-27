"use client";

import { AnchorHTMLAttributes, forwardRef } from "react";
import { useTransition } from "./TransitionProvider";

export const TransitionLink = forwardRef<
  HTMLAnchorElement,
  {
    href: string;
    children: React.ReactNode;
    className?: string;
    external?: boolean;
  } & AnchorHTMLAttributes<HTMLAnchorElement>
>(function TransitionLink({ href, children, className, external, onClick, ...rest }, ref) {
  const { go } = useTransition();

  if (external) {
    return (
      <a
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        e.preventDefault();
        go(href);
      }}
      {...rest}
    >
      {children}
    </a>
  );
});