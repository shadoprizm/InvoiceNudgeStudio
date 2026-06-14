"use client";

import { InvoiceData } from "@/types";

interface Props {
  invoice: InvoiceData;
  onChange: (data: InvoiceData) => void;
  daysOverdue: number;
}

export default function InvoiceForm({ invoice, onChange, daysOverdue }: Props) {
  const update = (field: keyof InvoiceData, value: string) => {
    onChange({ ...invoice, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Customer Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Customer Name
          </label>
          <input
            type="text"
            value={invoice.customerName}
            onChange={(e) => update("customerName", e.target.value)}
            placeholder="Sarah Mitchell"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm"
          />
        </div>

        {/* Invoice Number */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Invoice Number
          </label>
          <input
            type="text"
            value={invoice.invoiceNumber}
            onChange={(e) => update("invoiceNumber", e.target.value)}
            placeholder="INV-2024-0312"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm"
          />
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Amount (USD)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
            <input
              type="number"
              value={invoice.amount}
              onChange={(e) => update("amount", e.target.value)}
              placeholder="4500"
              className="w-full pl-7 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Due Date
          </label>
          <input
            type="date"
            value={invoice.dueDate}
            onChange={(e) => update("dueDate", e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm"
          />
        </div>
      </div>

      {/* Days Overdue (auto-calculated) */}
      {invoice.dueDate && (
        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium ${
              daysOverdue > 45
                ? "bg-red-50 text-red-700 border border-red-200"
                : daysOverdue > 21
                ? "bg-orange-50 text-orange-700 border border-orange-200"
                : daysOverdue > 7
                ? "bg-amber-50 text-amber-700 border border-amber-200"
                : daysOverdue > 0
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-slate-50 text-slate-600 border border-slate-200"
            }`}
          >
            <span>⏰</span>
            <span>
              {daysOverdue === 0
                ? "Not yet overdue"
                : `${daysOverdue} day${daysOverdue === 1 ? "" : "s"} overdue`}
            </span>
          </div>
        </div>
      )}

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Notes / Context <span className="text-slate-400 font-normal">(optional)</span>
        </label>
        <textarea
          value={invoice.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="Monthly retainer, previous emails ignored, etc."
          rows={2}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm resize-none"
        />
      </div>
    </div>
  );
}
