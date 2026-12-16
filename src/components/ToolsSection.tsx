"use client";

import { useState } from "react";
import { ToolTowersScene } from "@/components/ToolTowersScene";
import { CATEGORIES } from "@/lib/tools";

export function ToolsSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const selected = CATEGORIES.find((c) => c.id === selectedId) ?? null;

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
      <div className="mb-10 md:mb-14">
        <p className="text-body text-muted">(Tools & technology)</p>
        <h2 className="mt-2 text-display font-display tracking-tight text-ink">The stack, mapped</h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <ToolTowersScene
            selectedId={selectedId}
            hoveredId={hoveredId}
            onSelect={setSelectedId}
            onHover={setHoveredId}
          />
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(selectedId === cat.id ? null : cat.id)}
                onMouseEnter={() => setHoveredId(cat.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-pressed={selectedId === cat.id}
                className={
                  "text-body transition-colors " +
                  (selectedId === cat.id ? "text-primary" : "text-muted hover:text-ink")
                }
              >
                <span className="tabular-nums text-muted/60">{cat.pin}</span>{" "}
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-hairline p-5">
          {!selected ? (
            <p className="text-body text-muted">
              Click a tower — or a number in the list — to see what's inside and how it connects.
            </p>
          ) : (
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-body text-muted">{selected.pin}</span>
                <h3 className="font-display text-heading tracking-tight text-ink">{selected.label}</h3>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {selected.tools.map((tool) => (
                  <div key={tool.name} className="flex items-center gap-2">
                    <tool.icon className="size-4 shrink-0 text-primary" strokeWidth={1.75} />
                    <span className="text-body text-ink">{tool.name}</span>
                  </div>
                ))}
              </div>

              {selected.connections.length > 0 && (
                <div className="mt-6 border-t border-hairline pt-4">
                  <p className="text-body text-muted">Connects to</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {selected.connections.map((id) => {
                      const other = CATEGORIES.find((c) => c.id === id);
                      if (!other) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setSelectedId(id)}
                          className="text-body text-primary underline-offset-4 hover:underline"
                        >
                          {other.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}