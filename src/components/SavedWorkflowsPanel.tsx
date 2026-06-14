"use client";

import { SavedWorkflow, STAGE_INFO, TONE_INFO } from "@/types";
import { calculateDaysOverdue } from "@/lib/templates";

interface Props {
  workflows: SavedWorkflow[];
  onLoad: (wf: SavedWorkflow) => void;
  onDelete: (id: string) => void;
  onLoadDemos: () => void;
  compact?: boolean;
}

export default function SavedWorkflowsPanel({ workflows, onLoad, onDelete, onLoadDemos, compact }: Props) {
  const formatAmount = (amt: string) => {
    const num = parseFloat(amt);
    if (isNaN(num)) return amt || "$0";
    return num.toLocaleString("en-US", { style: "currency", currency: "USD" });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
          <span>💾</span> Saved Workflows
        </h2>
        <button
          onClick={onLoadDemos}
          className="text-xs font-medium text-brand-600 hover:text-brand-700"
          title="Load demo workflows"
        >
          + Load Demos
        </button>
      </div>

      {workflows.length === 0 ? (
        <div className="text-center py-8 text-slate-400">
          <p className="text-sm">No saved workflows yet.</p>
          <p className="text-xs mt-1">Fill in a form and hit Save, or load demos.</p>
        </div>
      ) : (
        <div className={`space-y-2 ${compact ? "max-h-64" : "max-h-96"} overflow-y-auto`}>
          {workflows.map((wf) => {
            const days = calculateDaysOverdue(wf.data.dueDate);
            const stageInfo = STAGE_INFO[wf.data.stage];
            const toneInfo = TONE_INFO[wf.data.tone];
            const isDemo = wf.id.startsWith("demo-");
            return (
              <div
                key={wf.id}
                className="border border-slate-200 rounded-lg p-3 hover:border-slate-300 transition-colors group"
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    onClick={() => onLoad(wf)}
                    className="flex-1 text-left min-w-0"
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      {isDemo && (
                        <span className="text-[10px] bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded font-medium shrink-0">
                          DEMO
                        </span>
                      )}
                      <span className="font-medium text-sm text-slate-800 truncate">{wf.name}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500">
                      <span className="truncate">{wf.data.customerName || "—"}</span>
                      <span>{formatAmount(wf.data.amount)}</span>
                      <span>{days}d overdue</span>
                      <span className="flex items-center gap-1">
                        {stageInfo.icon} {stageInfo.label}
                      </span>
                      <span>{toneInfo.emoji} {toneInfo.label}</span>
                    </div>
                  </button>
                  <button
                    onClick={() => onDelete(wf.id)}
                    className="text-slate-300 hover:text-red-500 transition-colors p-1 shrink-0"
                    title="Delete workflow"
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
