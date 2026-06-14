import { InvoiceData, SavedWorkflow } from "@/types";

export const demoWorkflows: Omit<SavedWorkflow, "id" | "createdAt">[] = [
  {
    name: "Acme Corp — Design Retainer",
    data: {
      customerName: "Sarah Mitchell",
      invoiceNumber: "INV-2024-0312",
      amount: "4500",
      dueDate: getRelativeDate(-5),
      notes: "Monthly design retainer for Q1 deliverables",
      stage: "gentle",
      tone: "friendly",
    },
  },
  {
    name: "TechFlow SaaS — Development Sprint",
    data: {
      customerName: "James Park",
      invoiceNumber: "INV-2024-0298",
      amount: "12500",
      dueDate: getRelativeDate(-15),
      notes: "Custom development sprint — 3 weeks of engineering",
      stage: "firm",
      tone: "professional",
    },
  },
  {
    name: "Bluebird Marketing — Campaign Package",
    data: {
      customerName: "Elena Rodriguez",
      invoiceNumber: "INV-2024-0255",
      amount: "8200",
      dueDate: getRelativeDate(-38),
      notes: "Q4 holiday campaign — no response to previous emails",
      stage: "final",
      tone: "firm",
    },
  },
];

function getRelativeDate(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

export function createDemoWorkflows(): SavedWorkflow[] {
  return demoWorkflows.map((w, i) => ({
    ...w,
    id: `demo-${i + 1}`,
    createdAt: new Date().toISOString(),
  }));
}
