"use client";

import { useScrollReveal } from "@/lib/use-scroll-reveal";

interface StepCardProps {
  readonly number: number;
  readonly title: string;
  readonly children: React.ReactNode;
  readonly isComplete?: boolean;
}

export function StepCard({ number, title, children, isComplete }: StepCardProps) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal mb-14">
      <div className="flex items-center gap-4 mb-5">
        <div className="w-12 h-12 min-w-12 bg-green text-navy font-extrabold text-xl rounded-[14px] flex items-center justify-center">
          {isComplete ? "\u2713" : number}
        </div>
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>

      <div className="bg-navy-light border border-navy-mid rounded-2xl p-6 sm:p-8">
        {children}
      </div>
    </div>
  );
}
