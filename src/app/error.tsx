"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string"
      ? error.digest
      : null;

  return (
    <section className="flex min-h-svh w-full flex-col justify-between bg-paper px-6 pb-10 pt-28 text-ink md:px-10 lg:px-12">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-hairline pt-5 text-[0.72rem] uppercase tracking-[0.2em] text-muted">
        <span>Recovery</span>
        <span>Runtime error</span>
      </div>

      <div className="mx-auto my-auto grid w-full max-w-7xl grid-cols-1 gap-10 py-14 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="text-body text-accent">(Interrupted)</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,5.25rem)] font-medium leading-[0.96] tracking-[-0.04em] text-ink">
            Something broke while rendering this view.
          </h1>
          <p className="mt-5 max-w-xl text-body text-muted">
            Most runtime errors are temporary. Retry to reload this route
            cleanly, or head back to the homepage.
          </p>
          {digest && (
            <p className="mt-5 inline-block border-l-2 border-accent pl-3 font-mono text-[0.78rem] text-muted">
              Reference: {digest}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end">
          <button
            type="button"
            onClick={() => retry()}
            className="group inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-ink px-6 text-body font-medium text-paper transition-colors duration-300 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <RotateCcw
              aria-hidden="true"
              className="size-4 transition-transform duration-500 group-hover:-rotate-180"
              strokeWidth={1.8}
            />
            <span>Try again</span>
          </button>

          <Link
            href="/"
            className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-ink/20 px-6 text-body font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span>Return home</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </Link>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-hairline pt-5 text-[0.72rem] uppercase tracking-[0.2em] text-muted">
        <span>Safe fallback</span>
        <span className="tabular-nums">500</span>
      </div>
    </section>
  );
}
