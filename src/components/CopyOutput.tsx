"use client";

import { useState } from "react";
import { Channel, CHANNEL_INFO } from "@/types";

interface Props {
  channel: Channel;
  copy: string;
}

export default function CopyOutput({ channel, copy }: Props) {
  const [copied, setCopied] = useState(false);
  const info = CHANNEL_INFO[channel];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = copy;
      ta.select();
      document.execCommand("copy");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const overLimit = copy.length > info.maxLength;

  return (
    <div>
      <div className="relative">
        <pre className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm text-slate-700 whitespace-pre-wrap break-words font-sans max-h-80 overflow-y-auto pr-12">
          {copy || "Fill in the form to generate copy..."}
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
          title="Copy to clipboard"
        >
          {copied ? "✅ Copied!" : "📋 Copy"}
        </button>
      </div>
      <div className="flex items-center justify-between mt-2 text-xs">
        <span className={`${overLimit ? "text-red-500 font-medium" : "text-slate-400"}`}>
          {copy.length} / {info.maxLength} chars
          {overLimit && " ⚠️ over limit"}
        </span>
        <span className="text-slate-400">{info.label}</span>
      </div>
    </div>
  );
}
