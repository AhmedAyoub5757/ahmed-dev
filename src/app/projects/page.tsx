import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/TransitionLink";
import { CATEGORY_LABELS, PROJECTS, type ProjectCategory } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects — Ahmed Ayoub",
  description: "Full archive of shipped platforms, interfaces, and experiments.",
};

const CATEGORIES = Object.keys(CATEGORY_LABELS) as ProjectCategory[];

export default function ProjectsPage() {
  return (
    <section className="mx-auto min-h-svh w-full max-w-7xl px-6 pb-24 pt-32 md:px-10 md:pb-32 lg:px-12">
      <div className="mb-16 border-b border-hairline pb-10">
        <p className="text-body text-muted">(Archive)</p>
        <h1 className="mt-2 font-display text-display font-medium leading-[0.94] tracking-[-0.04em] text-ink">
          All projects
        </h1>
        <p className="mt-4 max-w-xl text-body text-muted">
          {PROJECTS.length} builds across full-stack platforms, frontend motion,
          PHP &amp; Laravel, WordPress, and systems work.
        </p>
      </div>

      <div className="space-y-20">
        {CATEGORIES.map((category) => {
          const items = PROJECTS.filter((p) => p.category === category);
          if (items.length === 0) return null;

          return (
            <div key={category}>
              <div className="mb-8 flex items-baseline justify-between border-b border-hairline pb-3">
                <h2 className="font-display text-[1.6rem] font-medium tracking-[-0.025em] text-ink">
                  {CATEGORY_LABELS[category]}
                </h2>
                <span className="text-[0.8rem] tabular-nums text-muted">
                  {String(items.length).padStart(2, "0")}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((project) => (
                  <TransitionLink
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    data-cursor="View"
                    className="group flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-ink/5">
                      {project.hasImage ? (
                        <Image
                          src={project.image}
                          alt={project.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-ink text-paper">
                          <span className="font-display text-[1.4rem] tracking-[-0.02em] opacity-80">
                            {project.name}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-[1.25rem] font-medium tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-accent">
                        {project.name}
                      </h3>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        strokeWidth={1.8}
                      />
                    </div>

                    <p className="mt-1 text-[0.875rem] text-muted">
                      {project.meta}
                    </p>
                  </TransitionLink>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
