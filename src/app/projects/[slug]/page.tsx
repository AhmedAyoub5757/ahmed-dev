import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/TransitionLink";
import ArrowFillButton from "@/components/ui/arrow-fill-button";
import { CATEGORY_LABELS, PROJECTS } from "@/lib/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found — Ahmed Ayoub" };
  return {
    title: `${project.name} — Ahmed Ayoub`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="mx-auto min-h-svh w-full max-w-7xl px-6 pb-24 pt-32 md:px-10 md:pb-32 lg:px-12">
      <TransitionLink
        href="/projects"
        className="group mb-10 inline-flex items-center gap-2 text-body text-muted transition-colors duration-200 hover:text-ink"
      >
        <ArrowLeft
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
          strokeWidth={1.8}
        />
        <span>All projects</span>
      </TransitionLink>

      <header className="grid grid-cols-12 items-end gap-x-6 gap-y-8 border-b border-hairline pb-10 lg:gap-x-8">
        <div className="col-span-12 lg:col-span-8">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-accent">
            {CATEGORY_LABELS[project.category]}
          </p>
          <h1 className="mt-3 font-display text-display font-medium leading-[0.95] tracking-[-0.04em] text-ink">
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-heading font-normal leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        <div className="col-span-12 flex flex-col gap-5 lg:col-span-4 lg:items-end">
          <div className="flex flex-wrap gap-2 lg:justify-end">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-hairline px-3 py-1 text-[0.78rem] text-ink/75"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.url && (
            <ArrowFillButton
              btnText="Visit live site"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            />
          )}
        </div>
      </header>

      <div className="relative mt-12 aspect-[16/10] w-full overflow-hidden border border-hairline bg-ink/5">
        {project.hasImage ? (
          <Image
            src={project.image}
            alt={project.name}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-ink text-paper">
            <span className="font-display text-display opacity-80">
              {project.name}
            </span>
          </div>
        )}
      </div>

      <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center">
        <span className="text-[0.75rem] uppercase tracking-[0.2em] text-muted">
          Next project
        </span>
        <TransitionLink
          href={`/projects/${nextProject.slug}`}
          data-cursor="Next"
          className="group inline-flex items-center gap-2 font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium tracking-[-0.03em] text-ink transition-colors duration-200 hover:text-accent"
        >
          <span>{nextProject.name}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-6 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.8}
          />
        </TransitionLink>
      </div>
    </article>
  );
}
