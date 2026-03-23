"use client";

import { useScrollReveal } from "@/lib/use-scroll-reveal";

const PATTERNS = [
  { icon: "\u2709", name: "Email Triage", desc: "Categorize, prioritize, draft replies" },
  { icon: "\uD83D\uDCC5", name: "Meeting Prep", desc: "Research attendees, pull context, create agenda" },
  { icon: "\uD83D\uDCC4", name: "Content Research", desc: "Find trends, compile sources, draft outlines" },
  { icon: "\uD83D\uDCCA", name: "Data Analysis", desc: "Pull metrics, spot anomalies, generate reports" },
  { icon: "\uD83D\uDC65", name: "Lead Qualification", desc: "Research prospects, score fit, prep outreach" },
  { icon: "\uD83D\uDCDA", name: "Learning Assistant", desc: "Summarize courses, create flashcards, quiz you" },
] as const;

export function PatternGallery() {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal grid grid-cols-2 sm:grid-cols-3 gap-4 my-6">
      {PATTERNS.map((p) => (
        <div
          key={p.name}
          className="bg-navy border border-navy-mid rounded-xl p-5 text-center hover:border-green hover:-translate-y-0.5 transition-all"
        >
          <div className="text-3xl mb-2">{p.icon}</div>
          <h4 className="text-sm font-bold mb-1">{p.name}</h4>
          <p className="text-xs text-gray m-0">{p.desc}</p>
        </div>
      ))}
    </div>
  );
}
