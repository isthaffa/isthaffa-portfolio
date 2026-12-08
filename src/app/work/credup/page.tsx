import type { Metadata } from "next";
import Nav from "@/components/Nav";
import CredupCaseStudy from "@/components/credup/CredupCaseStudy";

export const metadata: Metadata = {
  title: "CredUp case study | Ahmed Isthaffa",
  description:
    "How CredUp's AI extraction pipeline, OCR strategy, review agents, RAG co-pilot and LLM gateway turn SME loan documents into verified data.",
};

export default function CredupPage() {
  return (
    <main className="noise relative overflow-x-clip">
      <Nav home={false} />
      <CredupCaseStudy />
    </main>
  );
}
