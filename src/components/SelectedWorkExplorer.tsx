"use client";

import { useEffect, useState } from "react";
import GlassFolder, {
  type ArtRecipe,
  type FolderFile,
} from "@/components/ui/glass-folder-cards";
import ArrowFillButton from "@/components/ui/arrow-fill-button";
import { PROJECTS, type ProjectCategory } from "@/lib/projects";

// On-brand art: every recipe draws from navy / rust / paper / ink only.
const BRAND_RECIPES: ArtRecipe[] = [
  {
    style: "marble",
    colors: ["#0a0e1a", "#102c77", "#2d4a94", "#c8743a", "#f7f6f2"],
    scale: 0.72,
    warp: 3.0,
    angle: -0.5,
    gloss: 0.45,
    veins: 0.4,
  },
  {
    style: "streak",
    colors: ["#f7f6f2", "#dfe3ee", "#2d4a94", "#102c77", "#0a0e1a"],
    scale: 0.68,
    warp: 1.5,
    angle: 0.3,
    gloss: 0.2,
    veins: 0,
  },
  {
    style: "marble",
    colors: ["#0a0e1a", "#102c77", "#c8743a", "#e0a06c", "#f7f6f2"],
    scale: 0.8,
    warp: 3.6,
    angle: 1.1,
    gloss: 0.5,
    veins: 0.55,
  },
  {
    style: "marble",
    colors: ["#102c77", "#0a0e1a", "#2d4a94", "#6b7280", "#f7f6f2"],
    scale: 0.65,
    warp: 2.8,
    angle: -1.2,
    gloss: 0.4,
    veins: 0.3,
  },
  {
    style: "streak",
    colors: ["#0a0e1a", "#102c77", "#c8743a", "#f7f6f2"],
    scale: 0.75,
    warp: 1.8,
    angle: 2.0,
    gloss: 0.3,
    veins: 0,
  },
];

type FolderDef = {
  category: ProjectCategory;
  label: string;
  tone: "light" | "dark";
  labelPlacement: "bottom-left" | "top-left" | "top-right";
};

const FOLDER_ORDER: FolderDef[] = [
  {
    category: "frontend-motion",
    label: "Frontend & Motion",
    tone: "light",
    labelPlacement: "bottom-left",
  },
  {
    category: "full-stack-platforms",
    label: "Full-Stack Platforms",
    tone: "dark",
    labelPlacement: "top-right",
  },
  {
    category: "php-laravel",
    label: "PHP & Laravel",
    tone: "light",
    labelPlacement: "top-left",
  },
  {
    category: "wordpress-cms",
    label: "WordPress & CMS",
    tone: "light",
    labelPlacement: "bottom-left",
  },
  {
    category: "systems-engineering",
    label: "Systems & Engineering",
    tone: "dark",
    labelPlacement: "top-left",
  },
];

function useFolderWidth() {
  const [width, setWidth] = useState(300);
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 480) setWidth(220);
      else if (w < 768) setWidth(260);
      else if (w < 1024) setWidth(300);
      else setWidth(340);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return width;
}

export function SelectedWorkExplorer() {
  const width = useFolderWidth();

  return (
    <section id="project-archive" className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10 md:py-32 lg:px-12">
      <div className="mb-14 md:mb-20" data-aos="fade-up">
        <p className="text-body text-muted">(Browse by discipline)</p>
        <h2 className="mt-2 text-display font-display tracking-tight text-ink">
          The project archive
        </h2>
      </div>

      <div className="grid grid-cols-12 items-end gap-x-6 gap-y-20 md:gap-x-8 xl:gap-x-10">
        {FOLDER_ORDER.map((folder, i) => {
          const projects = PROJECTS.filter(
            (p) => p.category === folder.category && p.featured,
          );
          //   const files: FolderFile[] = projects.map((p) => ({
          //     name: p.name,
          //     meta: p.meta,
          //     image: p.image,
          //     href: `/projects/${p.slug}`,
          //   }));
          const files: FolderFile[] = projects.map((p, idx) =>
            p.hasImage
              ? {
                  name: p.name,
                  meta: p.meta,
                  image: p.image,
                  href: `/projects/${p.slug}`,
                }
              : {
                  name: p.name,
                  meta: p.meta,
                  art: BRAND_RECIPES[(i + idx + 1) % BRAND_RECIPES.length],
                  href: `/projects/${p.slug}`,
                },
          );

          const position =
            i === 3 ? "xl:col-start-3" : i === 4 ? "md:col-start-4 xl:col-start-7" : "";

          return (
            <div
              key={folder.category}
              className={`col-span-12 flex justify-center md:col-span-6 xl:col-span-4 ${position}`}
            >
              <GlassFolder
                label={folder.label}
                tone={folder.tone}
                labelPlacement={folder.labelPlacement}
                art={BRAND_RECIPES[i % BRAND_RECIPES.length]}
                seed={i + 1}
                action="none"
                files={files}
                width={width}
                appearDelay={i * 120}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-16 flex justify-center md:mt-20">
        <ArrowFillButton btnText="Browse all projects" href="/projects" />
      </div>
    </section>
  );
}
