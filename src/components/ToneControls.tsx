"use client";

import { Tone, TONE_INFO } from "@/types";

interface Props {
  value: Tone;
  onChange: (tone: Tone) => void;
}

const TONES: Tone[] = ["professional", "friendly", "direct", "firm"];

export default function ToneControls({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {TONES.map((tone) => {
        const info = TONE_INFO[tone];
        const isActive = value === tone;
        return (
          <button
            key={tone}
            onClick={() => onChange(tone)}
            className={`p-3 rounded-xl border-2 transition-all text-center ${
              isActive
                ? "border-brand-500 bg-brand-50 ring-2 ring-brand-500/20"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <div className="text-2xl mb-1">{info.emoji}</div>
            <div className={`font-bold text-sm ${isActive ? "text-brand-700" : "text-slate-700"}`}>
              {info.label}
            </div>
            <div className="text-xs text-slate-400 mt-0.5 leading-tight">{info.description}</div>
          </button>
        );
      })}
    </div>
  );
}
