"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type UIEvent,
} from "react";
import { ArrowUpRight, X } from "lucide-react";
import { CATEGORY_LABELS, PROJECTS } from "@/lib/projects";

const TUNNEL_ROWS = 5;
const TABLET_ROWS = 3;
const COLUMNS = Math.ceil(PROJECTS.length / TUNNEL_ROWS);
const TABLET_COLUMNS = Math.ceil(PROJECTS.length / TABLET_ROWS);
const FOCUS_START = 0.45;
const FOCUS_END = 0.8;
const SECTION_SCROLL_VH = 500;

const SCREENSHOT_POOL = [
  ...PROJECTS.filter((project) => project.hasImage).map((project) => project.image),
  "/work/other/mycomm.png",
  "/work/other/nordhouse.png",
  "/work/other/scoopsy.png",
];

const projectsWithScreenshots = PROJECTS.map((project, index) => ({
  ...project,
  displayImage: project.hasImage
    ? project.image
    : SCREENSHOT_POOL[index % SCREENSHOT_POOL.length],
}));

type GalleryPhase = "opening" | "fill" | "spotlight" | "exit";

function rowOffset(row: number, rows: number) {
  return `${(row - (rows - 1) / 2) * 158}px`;
}

function cardAngle(column: number, columns: number, spacing: number, stagger: number) {
  return `${(column - (columns - 1) / 2) * spacing + stagger}rad`;
}

export function CardTunnelSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState<GalleryPhase>("opening");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [reducedFocusedIndex, setReducedFocusedIndex] = useState<number | null>(null);
  const hasEntered = useInView(sectionRef, { once: true, amount: 0.02 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const wallScale = useTransform(
    scrollYProgress,
    [0, 0.25, FOCUS_START, FOCUS_END, 1],
    [0.78, 0.88, 1.05, 0.98, 0.58],
  );
  const wallTilt = useTransform(
    scrollYProgress,
    [0, 0.25, FOCUS_START, FOCUS_END, 1],
    [-1, -2, 2, 0, -13],
  );
  const introOpacity = useTransform(scrollYProgress, [0, 0.08, 0.2, 0.28], [1, 1, 1, 0]);
  const indexOpacity = useTransform(scrollYProgress, [0.38, 0.46, 0.78, 0.84], [0, 1, 1, 0]);
  const captionOpacity = useTransform(scrollYProgress, [0.43, 0.48, 0.78, 0.83], [0, 1, 1, 0]);
  const pointerX = useSpring(0, { stiffness: 100, damping: 24 });
  const pointerY = useSpring(0, { stiffness: 100, damping: 24 });
  const activeProject = projectsWithScreenshots[activeIndex];
  const hasFocus = phase === "spotlight" || reducedFocusedIndex !== null;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (reducedMotion) return;

    if (progress < 0.25) setPhase("opening");
    else if (progress < FOCUS_START) setPhase("fill");
    else if (progress < FOCUS_END) setPhase("spotlight");
    else setPhase("exit");

    if (progress >= FOCUS_START && progress < FOCUS_END) {
      const step = Math.min(
        PROJECTS.length - 1,
        Math.floor(((progress - FOCUS_START) / (FOCUS_END - FOCUS_START)) * PROJECTS.length),
      );
      setActiveIndex((current) => (current === step ? current : step));
    }
  });

  const jumpToProject = useCallback(
    (index: number) => {
      setActiveIndex(index);
      if (window.matchMedia("(max-width: 767px)").matches) {
        const track = mobileTrackRef.current;
        if (track) {
          const stride = track.clientWidth * 0.84 + 16;
          track.scrollTo({
            left: index * stride,
            behavior: reducedMotion ? "auto" : "smooth",
          });
        }
        return;
      }

      const section = sectionRef.current;
      if (!section) return;
      const targetProgress =
        FOCUS_START + ((index + 0.5) / PROJECTS.length) * (FOCUS_END - FOCUS_START);
      const scrollRange = Math.max(0, section.offsetHeight - window.innerHeight);
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: sectionTop + scrollRange * targetProgress,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [reducedMotion],
  );

  const handleWallPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -4);
    pointerY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 5);
  };

  const handleProjectCardClick = (index: number) => {
    if (reducedMotion) {
      setActiveIndex(index);
      setReducedFocusedIndex(index);
      return;
    }

    if (
      !window.matchMedia("(max-width: 767px)").matches &&
      phase === "spotlight" &&
      activeIndex === index
    ) {
      router.push(`/projects/${projectsWithScreenshots[index].slug}`);
      return;
    }
    jumpToProject(index);
  };

  const closeFocus = () => {
    if (reducedMotion) {
      setReducedFocusedIndex(null);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;
    const scrollRange = Math.max(0, section.offsetHeight - window.innerHeight);
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: sectionTop + scrollRange * (FOCUS_START - 0.015),
      behavior: "smooth",
    });
  };

  const handleMobileTrackScroll = (event: UIEvent<HTMLDivElement>) => {
    const track = event.currentTarget;
    const stride = track.clientWidth * 0.84 + 16;
    const index = Math.max(
      0,
      Math.min(PROJECTS.length - 1, Math.round(track.scrollLeft / stride)),
    );
    setActiveIndex((current) => (current === index ? current : index));
  };

  return (
    <section
      ref={sectionRef}
      className={`card-tunnel${reducedMotion ? " is-reduced-motion" : ""}${hasEntered ? " is-revealed" : ""}${hasFocus ? " has-focus" : ""}`}
      style={{ height: `${SECTION_SCROLL_VH}vh` }}
      aria-label="Selected projects"
    >
      <div
        className={`card-tunnel__stage${phase === "spotlight" ? " is-spotlight" : ""}`}
        onPointerMove={handleWallPointerMove}
        onPointerLeave={() => {
          pointerX.set(0);
          pointerY.set(0);
        }}
      >
        <div className="card-tunnel__backdrop" aria-hidden="true" />
        <div className="card-tunnel__topbar">
          <div className="card-tunnel__brand">
            <Image src="/logo.png" alt="" width={22} height={22} />
            <span>AHMED AYOUB</span>
          </div>
        </div>

        <motion.div
          className="card-tunnel__intro"
          style={{ opacity: introOpacity }}
          aria-hidden={phase !== "opening"}
        >
          <p className="card-tunnel__eyebrow">A collection in motion</p>
          <h2>Ideas built<br />to leave a mark.</h2>
          <p className="card-tunnel__intro-copy">
            A closer look at digital places, products, and the details between.
          </p>
          <span className="card-tunnel__scroll-hint">
            SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
          </span>
        </motion.div>

        <motion.div
          className="card-tunnel__wall"
          style={{ scale: wallScale, rotateX: wallTilt, rotateY: pointerY, y: pointerX }}
          role="group"
          aria-label="Project gallery"
        >
          {projectsWithScreenshots.map((project, index) => {
            const row = Math.floor(index / COLUMNS);
            const column = index % COLUMNS;
            const tabletRow = index % TABLET_ROWS;
            const tabletColumn = Math.floor(index / TABLET_ROWS);
            const focused =
              (phase === "spotlight" && activeIndex === index) ||
              (reducedFocusedIndex === index && reducedMotion);
            const cardStyle = {
              "--wall-angle": cardAngle(column, COLUMNS, 0.34, row % 2 ? 0.12 : -0.12),
              "--wall-row": rowOffset(row, TUNNEL_ROWS),
              "--tablet-angle": cardAngle(
                tabletColumn,
                TABLET_COLUMNS,
                0.16,
                tabletRow % 2 ? 0.08 : -0.08,
              ),
              "--tablet-row": rowOffset(tabletRow, TABLET_ROWS),
            } as CSSProperties;

            return (
              <button
                className={`card-tunnel__card${focused ? " is-active" : ""}${phase === "spotlight" && !focused ? " is-dimmed" : ""}`}
                style={cardStyle}
                key={project.slug}
                type="button"
                aria-label={`Focus ${project.name}`}
                aria-pressed={focused}
                onClick={() => handleProjectCardClick(index)}
              >
                <span className="card-tunnel__card-image">
                  <Image
                    src={project.displayImage}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 84vw, (max-width: 1279px) 22vw, 17vw"
                  />
                </span>
                <span className="card-tunnel__card-meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{project.name}</span>
                </span>
              </button>
            );
          })}
        </motion.div>

        <motion.nav
          className="card-tunnel__index"
          style={{ opacity: indexOpacity }}
          aria-label="Project index"
        >
          <p className="card-tunnel__eyebrow">Inside the tunnel</p>
          <ol>
            {projectsWithScreenshots.map((project, index) => (
              <li key={project.slug}>
                <button
                  type="button"
                  className={activeIndex === index && phase === "spotlight" ? "is-current" : ""}
                  aria-current={activeIndex === index && phase === "spotlight" ? "true" : undefined}
                  onClick={() => handleProjectCardClick(index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{project.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </motion.nav>

        <motion.div className="card-tunnel__caption" style={{ opacity: captionOpacity }}>
          <div className="card-tunnel__caption-top">
            <p className="card-tunnel__eyebrow">
              LOOK {String(activeIndex + 1).padStart(2, "0")}
              <span aria-hidden="true">&nbsp; / &nbsp;</span>
              {CATEGORY_LABELS[activeProject.category]}
            </p>
            <button
              type="button"
              className="card-tunnel__close"
              aria-label="Close project focus"
              onClick={closeFocus}
            >
              <X size={16} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
          <h3>{activeProject.name}</h3>
          <p className="card-tunnel__description">{activeProject.description}</p>
          <div className="card-tunnel__actions">
            {activeProject.url && (
              <a href={activeProject.url} target="_blank" rel="noreferrer">
                View live <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
              </a>
            )}
          </div>
        </motion.div>

        <p className="card-tunnel__counter" aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")}
          <span> / {String(PROJECTS.length).padStart(2, "0")}</span>
        </p>

        <div className="card-tunnel__mobile">
          <div
            ref={mobileTrackRef}
            className="card-tunnel__mobile-track"
            onScroll={handleMobileTrackScroll}
            role="region"
            aria-label="Swipe through projects"
          >
            {projectsWithScreenshots.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                data-mobile-index={index}
                className={`card-tunnel__mobile-card${activeIndex === index ? " is-active" : ""}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Select ${project.name}`}
                aria-pressed={activeIndex === index}
              >
                <span className="card-tunnel__mobile-image">
                  <Image src={project.displayImage} alt="" fill sizes="84vw" />
                </span>
                <span className="card-tunnel__mobile-copy">
                  <span className="card-tunnel__eyebrow">
                    LOOK {String(index + 1).padStart(2, "0")}
                    <span aria-hidden="true">&nbsp; / &nbsp;</span>
                    {CATEGORY_LABELS[project.category]}
                  </span>
                  <strong>{project.name}</strong>
                  <span>{project.description}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="card-tunnel__mobile-footer">
            <span>{String(activeIndex + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
            <div className="card-tunnel__actions">
              {activeProject.url && (
                <a href={activeProject.url} target="_blank" rel="noreferrer">
                  View live <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
