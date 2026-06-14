"use client";

import { OverdueStage, STAGE_INFO, STAGE_ORDER } from "@/types";

interface Props {
  value: OverdueStage;
  onChange: (stage: OverdueStage) => void;
}

export default function StageSelector({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {STAGE_ORDER.map((stage) => {
        const info = STAGE_INFO[stage];
        const isActive = value === stage;
        const colorClasses: Record<string, { active: string; inactive: string }> = {
          emerald: {
            active: "bg-emerald-500 text-white border-emerald-500",
            inactive: "bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-300",
          },
          amber: {
            active: "bg-amber-500 text-white border-amber-500",
            inactive: "bg-amber-50 text-amber-800 border-amber-200 hover:border-amber-300",
          },
          orange: {
            active: "bg-orange-500 text-white border-orange-500",
            inactive: "bg-orange-50 text-orange-800 border-orange-200 hover:border-orange-300",
          },
          red: {
            active: "bg-red-500 text-white border-red-500",
            inactive: "bg-red-50 text-red-800 border-red-200 hover:border-red-300",
          },
        };
        const c = colorClasses[info.color];
        return (
          <button
            key={stage}
            onClick={() => onChange(stage)}
            className={`text-left p-3 rounded-xl border-2 transition-all ${
              isActive ? c.active : c.inactive
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{info.icon}</span>
              <span className="font-bold text-sm">{info.label}</span>
            </div>
            <div className="text-xs opacity-80 mb-1">{info.range}</div>
            <div className={`text-xs ${isActive ? "opacity-90" : "opacity-70"}`}>
              {info.description}
            </div>
          </button>
        );
      })}
    </div>
  );
}
