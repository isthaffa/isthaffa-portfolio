"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check, Pause, Play } from "lucide-react";
import clsx from "clsx";
import { stages } from "@/data/credup";

const DWELL = 6500;

export default function PipelineExplorer() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });

  useEffect(() => {
    if (!playing || !inView) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % stages.length), DWELL);
    return () => clearTimeout(t);
  }, [active, playing, inView]);

  const stage = stages[active];

  return (
    <div ref={ref} className="grid gap-4 lg:grid-cols-[320px_1fr]">
      {/* stage rail */}
      <div className="relative rounded-3xl border border-white/[0.08] bg-white/[0.02] p-3">
        <div className="mb-2 flex items-center justify-between px-3 pt-2">
          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">Document workflow</p>
          <button
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
          </button>
        </div>
        <ol className="relative">
          <div className="absolute bottom-6 left-[27px] top-6 w-px bg-white/10" />
          {stages.map((s, i) => {
            const done = i < active;
            const isActive = i === active;
            return (
              <li key={s.id}>
                <button
                  onClick={() => {
                    setActive(i);
                    setPlaying(false);
                  }}
                  className={clsx(
                    "relative flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors",
                    isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                  )}
                >
                  <span
                    className={clsx(
                      "relative z-10 mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-[10px] transition-colors",
                      isActive && "border-emerald-400 bg-emerald-400 text-black",
                      done && "border-emerald-400/50 bg-[#05060a] text-emerald-300",
                      !isActive && !done && "border-white/15 bg-[#05060a] text-zinc-500"
                    )}
                  >
                    {done ? <Check size={12} /> : i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className={clsx("block text-sm font-medium", isActive ? "text-white" : "text-zinc-300")}>
                      {s.name}
                    </span>
                    <span className="block truncate text-xs text-zinc-500">{s.short}</span>
                  </span>
                  {isActive && playing && (
                    <motion.span
                      key={`bar-${active}`}
                      className="absolute bottom-0 left-3 right-3 h-px origin-left bg-gradient-to-r from-emerald-400 to-cyan-400"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: inView ? 1 : 0 }}
                      transition={{ duration: DWELL / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* detail */}
      <div className="relative min-h-[520px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0a0c12]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid gap-6 p-6 sm:p-8"
          >
            <div>
              <p className="font-mono text-xs text-emerald-300/80">
                Stage {String(active + 1).padStart(2, "0")} · {stage.id}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-white">{stage.name}</h3>
              <ul className="mt-5 space-y-3">
                {stage.what.map((w, i) => (
                  <motion.li
                    key={w}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className="flex gap-3 text-[15px] leading-relaxed text-zinc-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    {w}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-violet-400/20 bg-violet-400/[0.06] p-4">
                <p className="font-mono text-[11px] uppercase tracking-widest text-violet-300">Design decision</p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{stage.decision}</p>
              </div>
            </div>
            <div className="min-w-0">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/60">
                <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
                  <span className="font-mono text-[11px] text-zinc-500">{stage.id.toLowerCase()}.flow</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-600">simplified</span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-zinc-300">
                  {stage.code.split("\n").map((line, i) => {
                    const [code, comment] = line.split("//");
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 + i * 0.05 }}
                      >
                        {code}
                        {comment !== undefined && <span className="text-zinc-600">{"//" + comment}</span>}
                      </motion.div>
                    );
                  })}
                </pre>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
