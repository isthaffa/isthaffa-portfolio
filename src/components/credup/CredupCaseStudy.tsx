"use client";

import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Lock, X } from "lucide-react";
import Link from "next/link";
import {
  agents,
  credupFacts,
  gateway,
  ocrRoute,
  principles,
  problem,
  ragSteps,
  results,
  stack,
  tenancy,
} from "@/data/credup";
import { Reveal, SectionHeading } from "../Reveal";
import SpotlightCard from "../SpotlightCard";
import NeuralBackground from "../NeuralBackground";
import Architecture from "./Architecture";
import PipelineExplorer from "./PipelineExplorer";
import AgentRun from "./AgentRun";

const toc = [
  ["problem", "Problem"],
  ["architecture", "Architecture"],
  ["pipeline", "Extraction"],
  ["ocr", "OCR"],
  ["reasoning", "Reasoning"],
  ["agents", "Agents"],
  ["rag", "RAG"],
  ["gateway", "LLM gateway"],
  ["results", "Results"],
] as const;

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export default function CredupCaseStudy() {
  return (
    <>
      {/* hero */}
      <header className="relative overflow-hidden px-4 pb-16 pt-36 sm:px-6">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <NeuralBackground />
        <div className="pointer-events-none absolute -left-40 top-0 h-[480px] w-[480px] animate-aurora rounded-full bg-emerald-500/20 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 top-32 h-[480px] w-[480px] animate-aurora rounded-full bg-cyan-500/15 blur-[120px] [animation-delay:-8s]" />
        <div className="relative mx-auto max-w-6xl">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft size={16} /> All projects
          </Link>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-emerald-300/80"
          >
            Case study · AI document intelligence
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[1] tracking-tight text-white sm:text-7xl"
          >
            CredUp: <span className="text-gradient">AI that reads loan files</span> and shows its work.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400"
          >
            A multi-tenant credit evaluation platform for SME lenders in Malaysia. It classifies and extracts bank
            statements, credit bureau reports and audited accounts, verifies every figure against its source, and
            prepares a credit assessment for an analyst to decide on.
          </motion.p>
          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-10 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-4 text-sm sm:grid-cols-4"
          >
            {[
              ["Role", "AI & full stack engineer"],
              ["Timeline", "Sep 2025 – present"],
              ["Status", "In production"],
              ["Stack", "NestJS · Next.js · LLMs"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">{k}</dt>
                <dd className="mt-1 text-zinc-200">{v}</dd>
              </div>
            ))}
          </motion.dl>

          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {credupFacts.map((f, i) => (
              <Reveal key={f.label} delay={0.4 + i * 0.06}>
                <SpotlightCard className="h-full p-5">
                  <p className="font-display text-4xl font-semibold text-white">{f.value}</p>
                  <p className="mt-1 text-sm text-zinc-500">{f.label}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </header>

      {/* sticky table of contents */}
      <nav
        aria-label="Case study sections"
        className="sticky top-[72px] z-30 border-y border-white/5 bg-[#05060a]/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 sm:px-6 [scrollbar-width:none]">
          {toc.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* problem */}
      <Section id="problem">
        <SectionHeading
          eyebrow="01 / The problem"
          title="Credit analysis was mostly retyping."
          sub="Every SME loan comes with a stack of documents, and the numbers in them decide the loan."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <SpotlightCard className="h-full p-7" color="248, 113, 113">
              <p className="font-mono text-[11px] uppercase tracking-widest text-rose-300/80">Before</p>
              <ul className="mt-4 space-y-3">
                {problem.before.map((t) => (
                  <li key={t} className="flex gap-3 text-zinc-400">
                    <X size={16} className="mt-1 shrink-0 text-rose-400/70" /> {t}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.1}>
            <SpotlightCard className="h-full p-7">
              <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-300/80">With CredUp</p>
              <ul className="mt-4 space-y-3">
                {problem.after.map((t) => (
                  <li key={t} className="flex gap-3 text-zinc-200">
                    <Check size={16} className="mt-1 shrink-0 text-emerald-400" /> {t}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </Section>

      {/* architecture */}
      <Section id="architecture">
        <SectionHeading
          eyebrow="02 / Architecture"
          title="One AI core, many lenders."
          sub="Each lender keeps its own portal and database. CredUp is the AI layer they call with a scoped API key."
        />
        <Reveal>
          <Architecture />
        </Reveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {tenancy.map((t, i) => (
            <Reveal key={t} delay={i * 0.05}>
              <div className="flex h-full gap-3 rounded-2xl border border-white/[0.06] p-4 text-sm text-zinc-400">
                <Lock size={14} className="mt-0.5 shrink-0 text-emerald-300" />
                {t}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* extraction pipeline */}
      <Section id="pipeline">
        <SectionHeading
          eyebrow="03 / Extraction architecture"
          title="Eight stages from PDF to trusted data."
          sub="Each document runs through a tracked workflow. Click a stage, or let it play."
        />
        <Reveal>
          <PipelineExplorer />
        </Reveal>
      </Section>

      {/* OCR */}
      <Section id="ocr">
        <SectionHeading
          eyebrow="04 / OCR strategy"
          title="Only OCR what needs it."
          sub="Text is read page by page from the cheapest reliable source. OCR is a fallback, not the default."
        />
        <div className="relative">
          <div className="absolute left-0 right-0 top-[38px] hidden h-px bg-gradient-to-r from-emerald-400/0 via-emerald-400/40 to-violet-400/0 lg:block" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {ocrRoute.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.07}>
                <div className="relative">
                  <span className="relative z-10 mx-auto grid h-[76px] w-24 place-items-center rounded-2xl border border-white/10 bg-[#0a0c12] font-display text-sm font-semibold text-white lg:mx-0">
                    {s.step}
                  </span>
                  <p className="mt-4 text-center text-sm leading-relaxed text-zinc-400 lg:text-left">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.2}>
          <p className="mt-12 max-w-3xl rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 text-sm leading-relaxed text-zinc-400">
            <span className="text-zinc-200">What I learned benchmarking OCR engines:</span> OCR and vision models each
            misread a few digits per document, and rarely the same ones. So the system keeps the OCR reading as
            evidence, cross-checks figures against arithmetic and the source line, and lets a visual read override OCR
            only when it independently finds the right row and column.
          </p>
        </Reveal>
      </Section>

      {/* reasoning */}
      <Section id="reasoning">
        <SectionHeading
          eyebrow="05 / How it reasons"
          title="Trust is designed in, not prompted in."
          sub="In credit decisions a confident wrong number is worse than no number. These rules shape every component."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.06}>
              <SpotlightCard className="h-full p-6" color={i % 2 ? "167, 139, 250" : "52, 211, 153"}>
                <p className="font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{p.body}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Credit assessment workflow, after the documents are approved
            </p>
            <div className="mt-4 flex min-w-max items-center gap-2">
              {[
                "Approved data intake",
                "Financial capacity analysis",
                "Risk synthesis",
                "Financing structure recommendation",
                "Independent review",
                "Analyst decides",
              ].map((s, i, arr) => (
                <div key={s} className="flex items-center gap-2">
                  <span
                    className={
                      i === arr.length - 1
                        ? "rounded-xl bg-white px-3 py-2 text-sm font-medium text-black"
                        : "rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-zinc-300"
                    }
                  >
                    {s}
                  </span>
                  {i < arr.length - 1 && <ChevronRight size={16} className="text-zinc-600" />}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* agents */}
      <Section id="agents">
        <SectionHeading
          eyebrow="06 / AI agents"
          title="Agents with budgets, not free rein."
          sub="Agents are used where judgement helps: what to read next and what to cross-check. Fixed code handles the figures."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {agents.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.08}>
              <SpotlightCard className="h-full p-6" color={i === 1 ? "167, 139, 250" : "52, 211, 153"}>
                <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">{a.role}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">{a.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{a.body}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {a.tools.map((t) => (
                    <span key={t} className="rounded-md bg-emerald-400/10 px-2 py-1 font-mono text-[11px] text-emerald-200">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-4 border-t border-white/5 pt-4 font-mono text-xs text-zinc-500">{a.limits}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <h3 className="font-display text-3xl font-semibold text-white">Inside a review run</h3>
            <p className="mt-4 leading-relaxed text-zinc-400">
              The review agent never receives whole documents. It starts from a short overview of each one, then
              picks one tool at a time: pull a document&apos;s figures, search every page for an amount, list pages,
              or read a single page.
            </p>
            <p className="mt-4 leading-relaxed text-zinc-400">
              Old tool results are condensed so the run stays inside its context budget. The final report has to
              say which documents it opened, which amounts it could not find in any document, and what is still
              unresolved.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <AgentRun />
          </Reveal>
        </div>
      </Section>

      {/* RAG */}
      <Section id="rag">
        <SectionHeading
          eyebrow="07 / RAG co-pilot"
          title="Ask the loan file a question."
          sub="Analysts chat with an application. Answers come only from that application's own documents."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ragSteps.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 transition hover:border-cyan-400/30">
                <span className="absolute -right-2 -top-4 font-display text-7xl font-bold text-white/[0.04] transition group-hover:text-cyan-400/10">
                  {s.n}
                </span>
                <h3 className="relative font-display text-xl font-semibold text-white">{s.title}</h3>
                <p className="relative mt-2 text-[15px] leading-relaxed text-zinc-400">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <p className="mt-6 text-sm text-zinc-500">
            If the vector store or embeddings are unavailable, indexing degrades gracefully: extraction still saves,
            and the portal is told RAG is unavailable instead of getting an error.
          </p>
        </Reveal>
      </Section>

      {/* gateway */}
      <Section id="gateway">
        <SectionHeading
          eyebrow="08 / LLM gateway"
          title="Provider-agnostic by design."
          sub="When a provider runs out of credit or goes down, work keeps moving."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {gateway.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 0.06}>
              <SpotlightCard className="h-full p-6" color="34, 211, 238">
                <h3 className="font-display text-lg font-semibold text-white">{g.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{g.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* results */}
      <Section id="results">
        <SectionHeading
          eyebrow="09 / Results"
          title="Measured, not assumed."
          sub="Changes to extraction are A/B tested on real document sets before they ship."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((r, i) => (
            <Reveal key={r.label} delay={i * 0.06}>
              <SpotlightCard className="h-full p-6">
                <p className="font-display text-4xl font-semibold text-white">{r.value}</p>
                <p className="font-mono text-xs uppercase tracking-widest text-emerald-300/80">{r.unit}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{r.label}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((g) => (
            <Reveal key={g.group}>
              <div className="h-full rounded-3xl border border-white/[0.06] p-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">{g.group}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {g.items.map((t) => (
                    <span key={t} className="rounded-lg border border-white/10 px-2.5 py-1 text-sm text-zinc-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-400/10 via-transparent to-violet-500/10 p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">Building something with documents and LLMs?</h3>
              <p className="mt-1 text-zinc-400">I&apos;d like to hear about it.</p>
            </div>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-black transition hover:bg-emerald-300"
            >
              Get in touch <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
