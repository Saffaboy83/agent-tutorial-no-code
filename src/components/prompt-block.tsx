"use client";

import { useState, useCallback } from "react";

interface PromptBlockProps {
  readonly label: string;
  readonly children: string;
}

export function PromptBlock({ label, children }: PromptBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API not available
    }
  }, [children]);

  return (
    <div className="relative bg-navy border border-navy-mid border-l-[3px] border-l-green rounded-[10px] my-5 group">
      <span className="absolute -top-2.5 left-3 bg-navy-light px-2 text-[0.7rem] text-gray uppercase tracking-widest">
        {label}
      </span>

      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 px-3 py-1 rounded-md text-xs font-medium bg-navy-mid text-gray hover:text-green hover:bg-navy-mid/80 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
        aria-label="Copy to clipboard"
      >
        {copied ? "Copied!" : "Copy"}
      </button>

      <pre className="p-5 pt-6 font-mono text-sm leading-relaxed text-green whitespace-pre-wrap overflow-x-auto">
        {children}
      </pre>
    </div>
  );
}
