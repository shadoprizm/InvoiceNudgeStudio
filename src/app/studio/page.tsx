"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { InvoiceData, SavedWorkflow, Channel, OverdueStage, Tone } from "@/types";
import { generateAllCopy, generateCsv, calculateDaysOverdue } from "@/lib/templates";
import { createDemoWorkflows } from "@/lib/demoData";
import InvoiceForm from "@/components/InvoiceForm";
import StageSelector from "@/components/StageSelector";
import ToneControls from "@/components/ToneControls";
import CopyOutput from "@/components/CopyOutput";
import EscalationTimeline from "@/components/EscalationTimeline";
import SavedWorkflowsPanel from "@/components/SavedWorkflowsPanel";

const STORAGE_KEY = "invoicenudge_workflows";

const emptyInvoice: InvoiceData = {
  customerName: "",
  invoiceNumber: "",
  amount: "",
  dueDate: "",
  notes: "",
  stage: "gentle",
  tone: "professional",
};

export default function StudioPage() {
  const [invoice, setInvoice] = useState<InvoiceData>(emptyInvoice);
  const [workflows, setWorkflows] = useState<SavedWorkflow[]>([]);
  const [activeChannel, setActiveChannel] = useState<Channel>("email");
  const [saveName, setSaveName] = useState("");
  const [showSaved, setShowSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load saved workflows from localStorage, seed with demos if empty
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setWorkflows(JSON.parse(stored));
      } else {
        const demos = createDemoWorkflows();
        setWorkflows(demos);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(demos));
      }
    } catch {
      const demos = createDemoWorkflows();
      setWorkflows(demos);
    }
  }, []);

  const persistWorkflows = useCallback((wfs: SavedWorkflow[]) => {
    setWorkflows(wfs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wfs));
    } catch {
      // ignore storage errors
    }
  }, []);

  const generatedCopy = generateAllCopy(invoice);
  const daysOverdue = calculateDaysOverdue(invoice.dueDate);

  const handleSave = () => {
    const name = saveName.trim() || `Invoice ${invoice.invoiceNumber || "Untitled"} — ${invoice.customerName || "Unknown"}`;
    const wf: SavedWorkflow = {
      id: `wf-${Date.now()}`,
      name,
      data: { ...invoice },
      createdAt: new Date().toISOString(),
    };
    persistWorkflows([wf, ...workflows]);
    setSaveName("");
  };

  const handleLoad = (wf: SavedWorkflow) => {
    setInvoice({ ...wf.data });
  };

  const handleDelete = (id: string) => {
    persistWorkflows(workflows.filter((w) => w.id !== id));
  };

  const handleExportCsv = () => {
    const data = workflows.map((w) => ({ name: w.name, data: w.data }));
    const csv = generateCsv(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "invoicenudge_export.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleLoadDemos = () => {
    const demos = createDemoWorkflows();
    const existingIds = new Set(workflows.map((w) => w.id));
    const newDemos = demos.filter((d) => !existingIds.has(d.id));
    persistWorkflows([...newDemos, ...workflows]);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <nav className="border-b border-slate-200 bg-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl">📩</span>
            <span className="font-bold text-slate-900 text-sm sm:text-base hidden sm:inline">InvoiceNudge</span>
            <span className="text-brand-600 font-bold text-sm sm:text-base hidden sm:inline">Studio</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCsv}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              title="Export all workflows as CSV"
            >
              <span>📊</span>
              <span className="hidden sm:inline">Export CSV</span>
            </button>
            <button
              onClick={() => setShowSaved(!showSaved)}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors flex items-center gap-1.5"
            >
              <span>💾</span>
              <span className="hidden sm:inline">Saved ({mounted ? workflows.length : 0})</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
        {/* Mobile Saved Panel Toggle */}
        {showSaved && (
          <div className="lg:hidden mb-4">
            <SavedWorkflowsPanel
              workflows={workflows}
              onLoad={handleLoad}
              onDelete={handleDelete}
              onLoadDemos={handleLoadDemos}
              compact
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-4 lg:gap-6">
          {/* Main Column */}
          <div className="space-y-4 lg:space-y-6 min-w-0">
            {/* Form + Controls */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6">
              <h2 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                <span>📝</span> Invoice Details
              </h2>
              <InvoiceForm invoice={invoice} onChange={setInvoice} daysOverdue={daysOverdue} />
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6">
              <h2 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                <span>🎚️</span> Overdue Stage
              </h2>
              <StageSelector
                value={invoice.stage}
                onChange={(stage: OverdueStage) => setInvoice({ ...invoice, stage })}
              />
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6">
              <h2 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                <span>🎭</span> Tone
              </h2>
              <ToneControls
                value={invoice.tone}
                onChange={(tone: Tone) => setInvoice({ ...invoice, tone })}
              />
            </div>

            {/* Escalation Timeline */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6">
              <h2 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                <span>📅</span> Escalation Timeline
              </h2>
              <EscalationTimeline currentStage={invoice.stage} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 lg:space-y-6">
            {/* Generated Copy */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 lg:sticky lg:top-20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <span>✨</span> Generated Copy
                </h2>
              </div>

              {/* Channel Tabs */}
              <div className="flex gap-1 bg-slate-100 p-1 rounded-lg mb-4">
                {(["email", "sms", "whatsapp"] as Channel[]).map((ch) => (
                  <button
                    key={ch}
                    onClick={() => setActiveChannel(ch)}
                    className={`flex-1 py-2 px-2 sm:px-3 rounded-md text-sm font-medium transition-colors ${
                      activeChannel === ch
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    <span className="mr-1">
                      {ch === "email" ? "📧" : ch === "sms" ? "💬" : "📲"}
                    </span>
                    <span className="capitalize hidden sm:inline">{ch}</span>
                    <span className="capitalize sm:hidden">{ch === "email" ? "Mail" : ch === "sms" ? "SMS" : "WA"}</span>
                  </button>
                ))}
              </div>

              <CopyOutput
                channel={activeChannel}
                copy={generatedCopy[activeChannel]}
              />

              {/* Save Controls */}
              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={saveName}
                    onChange={(e) => setSaveName(e.target.value)}
                    placeholder="Workflow name (optional)"
                    className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleSave}
                    className="bg-brand-600 hover:bg-brand-700 text-white font-medium text-sm px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
                  >
                    💾 Save
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Saved Workflows */}
            <div className="hidden lg:block">
              <SavedWorkflowsPanel
                workflows={workflows}
                onLoad={handleLoad}
                onDelete={handleDelete}
                onLoadDemos={handleLoadDemos}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
