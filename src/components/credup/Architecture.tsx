"use client";

import { motion } from "motion/react";
import {
  Bot,
  Brain,
  Building2,
  Calculator,
  Cloud,
  Database,
  FileSearch,
  FileText,
  MessagesSquare,
  ScanText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Node = { icon: LucideIcon; title: string; sub: string };

const portals: Node[] = [
  { icon: Building2, title: "Lender portal", sub: "Next.js · Supabase · system of record" },
  { icon: Building2, title: "Demo portal", sub: "Same pattern, prospect-safe data" },
  { icon: Building2, title: "Platform UI", sub: "React · Vite, for tenants without a portal" },
];

const core: Node[] = [
  { icon: FileSearch, title: "Extraction workflow", sub: "8 tracked stages" },
  { icon: Bot, title: "Agents", sub: "Source · review · intake" },
  { icon: Brain, title: "LLM gateway", sub: "Routing · failover · caching" },
  { icon: MessagesSquare, title: "RAG co-pilot", sub: "Tenant-scoped retrieval" },
  { icon: Calculator, title: "Decisioning", sub: "DSR and policy rules in code" },
  { icon: FileText, title: "Reports", sub: "PDF and Excel credit reports" },
  { icon: ShieldCheck, title: "Tenancy and audit", sub: "Scoped keys · rate limits" },
  { icon: Sparkles, title: "Learning", sub: "Reviewed correction patterns" },
];

const providers: Node[] = [
  { icon: Sparkles, title: "OpenAI · Gemini · Claude", sub: "Structured and vision calls" },
  { icon: ScanText, title: "Textract · Tesseract", sub: "Page-level OCR with fallback" },
  { icon: Database, title: "Chroma", sub: "Per-tenant vector collections" },
  { icon: Cloud, title: "MongoDB · Redis · S3", sub: "Jobs, runs, cache, files" },
];

function Card({ n, i }: { n: Node; i: number }) {
  const Icon = n.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.05 }}
      className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-black/40 p-3"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-emerald-300">
        <Icon size={17} />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-white">{n.title}</span>
        <span className="block text-xs text-zinc-500">{n.sub}</span>
      </span>
    </motion.div>
  );
}

function Wire({ label, reverse = false }: { label: string; reverse?: boolean }) {
  return (
    <div className="relative flex items-center justify-center py-3 lg:px-2 lg:py-0">
      {/* vertical on mobile, horizontal on desktop */}
      <div className="relative h-12 w-px bg-gradient-to-b from-emerald-400/50 to-violet-400/50 lg:h-px lg:w-full lg:bg-gradient-to-r">
        <motion.span
          className="absolute left-1/2 -ml-[3px] h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_2px] shadow-emerald-400/60 lg:hidden"
          animate={{ top: reverse ? ["100%", "0%"] : ["0%", "100%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute top-1/2 -mt-[3px] hidden h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_2px] shadow-emerald-400/60 lg:block"
          animate={{ left: reverse ? ["100%", "0%"] : ["0%", "100%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <span className="absolute left-1/2 top-1/2 ml-4 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#05060a] px-2 py-0.5 font-mono text-[10px] text-zinc-400 lg:left-1/2 lg:ml-0 lg:-translate-x-1/2 lg:-translate-y-[180%]">
        {label}
      </span>
    </div>
  );
}

export default function Architecture() {
  return (
    <div className="grid items-center gap-0 lg:grid-cols-[1fr_90px_1.5fr_90px_1fr]">
      <div className="space-y-3">
        <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-zinc-500">Lender portals</p>
        {portals.map((n, i) => (
          <Card key={n.title} n={n} i={i} />
        ))}
      </div>
      <Wire label="tenant API key" />
      <div className="relative rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.03] p-4">
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.12),transparent_60%)]" />
        <div className="relative mb-3 flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-300">CredUp core · NestJS</p>
          <span className="font-mono text-[10px] text-zinc-500">one API, many lenders</span>
        </div>
        <div className="relative grid gap-2.5 sm:grid-cols-2">
          {core.map((n, i) => (
            <Card key={n.title} n={n} i={i} />
          ))}
        </div>
      </div>
      <Wire label="providers" reverse />
      <div className="space-y-3">
        <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-zinc-500">Models and stores</p>
        {providers.map((n, i) => (
          <Card key={n.title} n={n} i={i} />
        ))}
      </div>
    </div>
  );
}
