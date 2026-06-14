"use client";

import { OverdueStage, STAGE_INFO, STAGE_ORDER } from "@/types";

interface Props {
  currentStage: OverdueStage;
}

const stageColors: Record<string, { dot: string; ring: string; bg: string; text: string; line: string }> = {
  emerald: { dot: "bg-emerald-500", ring: "ring-emerald-200", bg: "bg-emerald-50", text: "text-emerald-700", line: "bg-emerald-300" },
  amber: { dot: "bg-amber-500", ring: "ring-amber-200", bg: "bg-amber-50", text: "text-amber-700", line: "bg-amber-300" },
  orange: { dot: "bg-orange-500", ring: "ring-orange-200", bg: "bg-orange-50", text: "text-orange-700", line: "bg-orange-300" },
  red: { dot: "bg-red-500", ring: "ring-red-200", bg: "bg-red-50", text: "text-red-700", line: "bg-red-300" },
};

export default function EscalationTimeline({ currentStage }: Props) {
  const currentIndex = STAGE_ORDER.indexOf(currentStage);

  return (
    <div className="flex items-start gap-0 overflow-x-auto pb-2">
      {STAGE_ORDER.map((stage, i) => {
        const info = STAGE_INFO[stage];
        const c = stageColors[info.color];
        const isActive = stage === currentStage;
        const isPast = i < currentIndex;
        const isFuture = i > currentIndex;

        return (
          <div key={stage} className="flex items-start min-w-0 flex-1">
            {/* Step */}
            <div className={`flex flex-col items-center text-center px-2 ${i < STAGE_ORDER.length - 1 ? "flex-1" : ""}`}>
              <div className="flex items-center w-full">
                {/* Line before */}
                {i > 0 && (
                  <div className={`flex-1 h-1 rounded-full ${isPast ? c.line : "bg-slate-200"}`} />
                )}
                {/* Dot */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm shrink-0 ${
                    isActive
                      ? `${c.dot} text-white ring-4 ${c.ring} scale-110 transition-transform`
                      : isPast
                      ? `${c.dot} text-white opacity-60`
                      : "bg-slate-200 text-slate-400"
                  }`}
                >
                  {isPast ? "✓" : info.icon}
                </div>
                {/* Line after */}
                {i < STAGE_ORDER.length - 1 && (
                  <div className={`flex-1 h-1 rounded-full ${!isFuture ? c.line : "bg-slate-200"}`} />
                )}
              </div>
              {/* Label */}
              <div className="mt-2 px-1">
                <div className={`text-xs font-bold ${isActive ? c.text : isPast ? "text-slate-500" : "text-slate-400"}`}>
                  {info.label}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">{info.range}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
