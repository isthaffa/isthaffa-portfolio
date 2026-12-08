"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { RotateCcw } from "lucide-react";
import clsx from "clsx";
import { reviewRun } from "@/data/credup";

const style: Record<string, { prefix: string; className: string }> = {
  sys: { prefix: "context", className: "text-zinc-500" },
  call: { prefix: "tool", className: "text-emerald-300" },
  obs: { prefix: "result", className: "text-zinc-400" },
  think: { prefix: "model", className: "text-violet-300" },
  out: { prefix: "report", className: "text-amber-200" },
};

/** An illustrative run of the review agent's tool loop, played line by line. */
export default function AgentRun() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-20% 0px" });
  const [count, setCount] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView || count >= reviewRun.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 400 : 750);
    return () => clearTimeout(t);
  }, [inView, count, run]);

  const steps = reviewRun.slice(0, count).filter((l) => l.t === "call").length;

  return (
    <div ref={ref} className="overflow-hidden rounded-3xl border border-white/10 bg-[#0a0c12]">
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="font-mono text-xs text-zinc-400">review-agent · illustrative run, sample data</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-zinc-500">tool calls {steps}</span>
          <button
            onClick={() => {
              setCount(0);
              setRun((r) => r + 1);
            }}
            aria-label="Replay"
            className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-white/5 hover:text-white"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
      <div className="min-h-[380px] space-y-2 p-5 font-mono text-[12.5px] leading-relaxed">
        {reviewRun.slice(0, count).map((l, i) => (
          <motion.div
            key={`${run}-${i}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={clsx("flex gap-3", l.t === "obs" && "pl-4")}
          >
            <span className="w-14 shrink-0 text-right text-[10px] uppercase tracking-wider text-zinc-600 sm:w-16">
              {style[l.t].prefix}
            </span>
            <span className={clsx("min-w-0 break-words", style[l.t].className)}>
              {l.t === "call" && <span className="text-zinc-600">→ </span>}
              {l.text}
            </span>
          </motion.div>
        ))}
        {count < reviewRun.length && (
          <span className="ml-[68px] inline-block h-4 w-2 animate-blink bg-emerald-300 sm:ml-[76px]" />
        )}
      </div>
    </div>
  );
}
