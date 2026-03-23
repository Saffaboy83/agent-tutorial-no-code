"use client";

import { useScrollReveal } from "@/lib/use-scroll-reveal";

export function CtaSection() {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      className="reveal text-center py-16 px-8 bg-gradient-to-b from-transparent to-green-glow rounded-3xl mt-8"
    >
      <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
        Now Go Build Something
      </h2>
      <p className="text-gray-light text-lg max-w-[480px] mx-auto mb-8">
        You have the pattern. You have the tools. Pick one repeatable task that
        eats your time every week, and turn it into an agent today.
      </p>
      <a
        href="https://www.linkedin.com/in/arno-nievergeld/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-green text-navy font-bold text-base px-8 py-3.5 rounded-xl hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(16,185,129,0.3)] transition-all"
      >
        Follow for More No-Code AI Builds
      </a>
    </div>
  );
}
