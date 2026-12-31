"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";

const EMAIL = "ahmed42.dev@gmail.com";
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";

const SCOPES = [
  "Product build",
  "Frontend & motion",
  "Laravel / API",
  "CMS / E-commerce",
  "Audit / fix",
] as const;

const EASE = [0.16, 1, 0.3, 1] as const;

function LocalClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () => {
      try {
        return new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
      } catch {
        return "";
      }
    };
    setTime(fmt());
    const id = window.setInterval(() => setTime(fmt()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums text-ink" suppressHydrationWarning>
      {time || "--:--:--"} <span className="text-muted">PKT</span>
    </span>
  );
}

function UnderlineField({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative border-b border-ink/18 pb-2 pt-3">
      <label
        htmlFor={id}
        className="block text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted transition-colors duration-300 group-focus-within:text-accent"
      >
        {label}
        {required ? " *" : ""}
      </label>
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-[1.5px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-focus-within:scale-x-100"
      />
    </div>
  );
}

export function ContactSection() {
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorNote, setErrorNote] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope],
    );
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project inquiry${selectedScopes.length ? ` — ${selectedScopes.join(", ")}` : ""}`,
    );
    const body = encodeURIComponent(
      [
        `Hi Ahmed,`,
        ``,
        message || "(Your brief here)",
        ``,
        name ? `Name: ${name}` : "",
        email ? `Reply to: ${email}` : "",
        timeline ? `Timeline: ${timeline}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );
    return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    if (!ENDPOINT) {
      // Open pre-filled mail client if no endpoint env var is configured yet.
      window.location.href = buildMailtoHref();
      setStatus("sent");
      return;
    }

    setStatus("sending");
    setErrorNote("");

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          timeline,
          scopes: selectedScopes,
          message,
        }),
      });

      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorNote(
        "Couldn't submit right now. Use the direct email link instead.",
      );
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setTimeline("");
    setMessage("");
    setSelectedScopes([]);
    setErrorNote("");
    setStatus("idle");
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-paper py-24 text-ink md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-12 gap-x-6 gap-y-14 lg:gap-x-10">
          {/* Left column: editorial masthead & direct channels */}
          <div className="col-span-12 flex flex-col justify-between lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, ease: EASE }}
            >
              <p className="text-body text-muted">(Contact)</p>
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="mt-2 font-display text-[clamp(2.75rem,5.2vw,4.5rem)] font-medium leading-[0.94] tracking-[-0.04em] text-ink"
                >
                  Send a brief.
                </motion.h2>
              </div>
              <p className="mt-4 max-w-sm text-body text-muted">
                Scope, timing, or a quick question — write directly and I&apos;ll
                reply from my own inbox.
              </p>
            </motion.div>

            <div className="mt-12 border-t border-hairline">
              <div className="flex items-baseline justify-between border-b border-hairline py-4 text-[0.9rem]">
                <span className="text-muted">Local time</span>
                <LocalClock />
              </div>

              <div className="flex items-baseline justify-between gap-4 border-b border-hairline py-4">
                <span className="text-[0.9rem] text-muted">Email</span>
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-[0.95rem] font-medium text-ink transition-colors duration-300 hover:text-accent"
                  >
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy email address"
                    data-cursor="Copy"
                    className="inline-flex cursor-pointer items-center text-muted transition-colors duration-200 hover:text-accent"
                  >
                    {copied ? (
                      <Check className="size-4 text-accent" strokeWidth={2} />
                    ) : (
                      <Copy className="size-4" strokeWidth={1.7} />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-baseline justify-between border-b border-hairline py-4 text-[0.95rem]">
                <span className="text-muted">GitHub</span>
                <a
                  href="https://github.com/AhmedAyoub5757"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-medium text-ink transition-colors duration-300 hover:text-accent"
                >
                  <span>AhmedAyoub5757</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </a>
              </div>

              <div className="flex items-baseline justify-between border-b border-hairline py-4 text-[0.95rem]">
                <span className="text-muted">Medium</span>
                <a
                  href="https://medium.com/@kkahmed5757"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-medium text-ink transition-colors duration-300 hover:text-accent"
                >
                  <span>@kkahmed5757</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: tactile hairline-only inquiry sheet */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
            className="col-span-12 lg:col-span-7 lg:pl-6"
          >
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="flex min-h-[420px] flex-col justify-between border-t border-b border-hairline py-12"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-paper">
                      <Check className="size-5" strokeWidth={2} />
                    </span>
                    <h3 className="mt-6 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
                      {ENDPOINT ? "Brief received." : "Draft opened in mail."}
                    </h3>
                    <p className="mt-3 max-w-md text-body text-muted">
                      {ENDPOINT
                        ? "Thanks for reaching out — I'll review the details and reply directly."
                        : "Your pre-filled message is ready in your email client."}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-10 w-fit cursor-pointer border-b border-ink/30 pb-1 text-body font-medium text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    Send another note
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  {/* Honeypot field for bots */}
                  <input
                    type="text"
                    name="_gotcha"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Scope selector chips */}
                  <div>
                    <p className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted">
                      Focus
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SCOPES.map((scope) => {
                        const active = selectedScopes.includes(scope);
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => toggleScope(scope)}
                            aria-pressed={active}
                            className={`cursor-pointer rounded-full border px-4 py-2 text-[0.85rem] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                              active
                                ? "border-ink bg-ink text-paper"
                                : "border-ink/15 bg-transparent text-ink/75 hover:border-accent hover:text-accent"
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <UnderlineField id="contact-name" label="Name" required>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full bg-transparent text-heading text-ink placeholder:text-muted/45 focus:outline-none"
                      />
                    </UnderlineField>

                    <UnderlineField id="contact-email" label="Email" required>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-2 w-full bg-transparent text-heading text-ink placeholder:text-muted/45 focus:outline-none"
                      />
                    </UnderlineField>
                  </div>

                  <UnderlineField id="contact-timeline" label="Timeline">
                    <input
                      id="contact-timeline"
                      name="timeline"
                      type="text"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      placeholder="e.g. Q1 launch, flexible, urgent fix"
                      className="mt-2 w-full bg-transparent text-heading text-ink placeholder:text-muted/45 focus:outline-none"
                    />
                  </UnderlineField>

                  <UnderlineField id="contact-message" label="Brief" required>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What are we building, and what matters most?"
                      className="mt-2 w-full resize-none bg-transparent text-body leading-relaxed text-ink placeholder:text-muted/45 focus:outline-none"
                    />
                  </UnderlineField>

                  {status === "error" && errorNote && (
                    <p className="text-[0.9rem] text-accent">
                      {errorNote}{" "}
                      <a
                        href={buildMailtoHref()}
                        className="underline underline-offset-4"
                      >
                        Open email client
                      </a>
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      data-cursor="Send"
                      className="group inline-flex h-12 cursor-pointer items-center gap-3 rounded-full bg-ink px-7 text-body font-medium text-paper transition-colors duration-300 hover:bg-accent disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span>{status === "sending" ? "Sending…" : "Send brief"}</span>
                      <Send
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.8}
                      />
                    </button>

                    <a
                      href={buildMailtoHref()}
                      className="text-[0.85rem] text-muted underline-offset-4 transition-colors duration-200 hover:text-ink hover:underline"
                    >
                      Or open in email app
                    </a>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
