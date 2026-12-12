"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Github, Linkedin, Loader2, Mail, MessageCircle, TriangleAlert } from "lucide-react";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import DriftLines from "@/components/ui/DriftLines";
import { site } from "@/data/site";

type Status = "idle" | "loading" | "success" | "error";

const channels = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MessageCircle, label: "WhatsApp", value: site.whatsappDisplay, href: site.whatsapp },
  { icon: Linkedin, label: "LinkedIn", value: "Muhammad Ali Shibli", href: site.linkedin },
  { icon: Github, label: "GitHub", value: site.githubHandle, href: site.github },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Same contract as the original portfolio: POST /api/contact → Resend
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
        setError(data.error || "Failed to send message");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please try again.");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-28 md:py-40" aria-label="Contact">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-[30%] left-1/2 size-[90vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,255,69,0.10),transparent_60%)]" />
        <div className="grid-lines mask-radial absolute inset-0 opacity-50" />
      </div>

      <div className="wrap relative">
        <Reveal className="mb-8 flex items-center gap-4">
          <span className="font-mono text-[11px] text-lime">06</span>
          <span className="h-px w-10 bg-line-2" />
          <span className="eyebrow">Contact</span>
        </Reveal>

        <DriftLines distance={28}>
          <SplitText
            lines={["Have an idea?", "Let's make it *real.*"]}
            className="display text-[clamp(3rem,11vw,12rem)] text-bone"
          />
        </DriftLines>

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* Channels */}
          <div className="lg:col-span-5">
            <Reveal className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[14px] border border-line bg-graphite/60 px-5 py-4">
              <span className="flex items-center gap-2.5 text-[15px] text-bone">
                <span className="pulse-dot" aria-hidden /> Available for freelance & full-time roles
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">Replies within a day · PKT (GMT+5)</span>
            </Reveal>

            <div className="border-t border-line">
              {channels.map((c, i) => {
                const Icon = c.icon;
                const external = c.href.startsWith("http");
                return (
                  <Reveal key={c.label} delay={i * 0.06} className="border-b border-line">
                    <a
                      href={c.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-5 py-5"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-2 text-mute transition-colors duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                        <Icon size={18} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-mute-2">{c.label}</span>
                        <span className="block truncate text-lg text-bone transition-colors duration-300 group-hover:text-lime md:text-xl">
                          {c.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={20}
                        aria-hidden
                        className="shrink-0 text-mute transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime"
                      />
                    </a>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
            <form
              onSubmit={onSubmit}
              className="rounded-[14px] border border-line bg-graphite/70 p-6 md:p-10"
              noValidate={false}
            >
              <p className="eyebrow mb-8">Start a project</p>
              <div className="grid gap-8 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Your name</span>
                  <input
                    name="name"
                    maxLength={120}
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Jane Doe"
                    className="field"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Email</span>
                  <input
                    name="email"
                    maxLength={254}
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="jane@company.com"
                    className="field"
                  />
                </label>
              </div>
              <label className="mt-8 block">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Project details</span>
                <textarea
                  name="message"
                  maxLength={5000}
                  required
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell me about your product, timeline and goals…"
                  className="field resize-none"
                />
              </label>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
                <div aria-live="polite" className="min-h-6 text-[14px]">
                  <AnimatePresence mode="wait">
                    {status === "success" && (
                      <motion.p
                        key="ok"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-lime"
                      >
                        <Check size={16} aria-hidden /> Message sent — I&apos;ll be in touch soon.
                      </motion.p>
                    )}
                    {status === "error" && (
                      <motion.p
                        key="err"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-[#ff8a7a]"
                        role="alert"
                      >
                        <TriangleAlert size={16} aria-hidden /> {error}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <Magnetic>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    data-cursor="hide"
                    className="group inline-flex h-14 items-center gap-3 rounded-full bg-lime pl-7 pr-2 text-[15px] font-medium text-ink transition-opacity disabled:opacity-60"
                  >
                    {status === "loading" ? "Sending…" : "Send message"}
                    <span className="grid size-10 place-items-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:rotate-45">
                      {status === "loading" ? (
                        <Loader2 size={18} className="animate-spin" aria-hidden />
                      ) : (
                        <ArrowUpRight size={18} aria-hidden />
                      )}
                    </span>
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
