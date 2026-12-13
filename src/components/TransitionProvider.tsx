"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { TRANSITION_DURATION } from "@/lib/transition";

type Phase = "idle" | "covering" | "covered" | "revealing";

const TransitionContext = createContext<{
  phase: Phase;
  go: (href: string) => void;
} | null>(null);

export function useTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("useTransition must be used inside TransitionProvider");
  return ctx;
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const pendingHref = useRef<string | null>(null);
  const prevPathname = useRef(pathname);

  const go = useCallback(
    (href: string) => {
      if (phase !== "idle") return; // ignore clicks mid-transition
      pendingHref.current = href;
      setPhase("covering");
    },
    [phase]
  );

  // When "covering" finishes, navigate, then wait for the route to actually change.
  useEffect(() => {
    if (phase !== "covering") return;
    const t = setTimeout(() => {
      setPhase("covered");
      if (pendingHref.current) router.push(pendingHref.current);
    }, TRANSITION_DURATION * 1000);
    return () => clearTimeout(t);
  }, [phase, router]);

  // Detect the route actually changing while covered, then reveal.
  useEffect(() => {
    if (phase === "covered" && pathname !== prevPathname.current) {
      prevPathname.current = pathname;
      pendingHref.current = null;
      // small delay so the new page has a frame to mount under the overlay
      const t = setTimeout(() => setPhase("revealing"), 60);
      return () => clearTimeout(t);
    }
  }, [pathname, phase]);

  useEffect(() => {
    if (phase !== "revealing") return;
    const t = setTimeout(() => setPhase("idle"), TRANSITION_DURATION * 1000);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <TransitionContext.Provider value={{ phase, go }}>
      {children}
    </TransitionContext.Provider>
  );
}