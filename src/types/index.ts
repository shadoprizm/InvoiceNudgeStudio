export type OverdueStage = "gentle" | "firm" | "final" | "escalation";
export type Tone = "professional" | "friendly" | "direct" | "firm";
export type Channel = "email" | "sms" | "whatsapp";

export interface InvoiceData {
  customerName: string;
  invoiceNumber: string;
  amount: string;
  dueDate: string;
  notes: string;
  stage: OverdueStage;
  tone: Tone;
}

export interface SavedWorkflow {
  id: string;
  name: string;
  data: InvoiceData;
  createdAt: string;
}

export const STAGE_INFO: Record<
  OverdueStage,
  { label: string; range: string; description: string; color: string; icon: string }
> = {
  gentle: {
    label: "Gentle Reminder",
    range: "1–7 days overdue",
    description: "A soft nudge assuming the oversight was accidental.",
    color: "emerald",
    icon: "🌱",
  },
  firm: {
    label: "Firm Follow-up",
    range: "8–21 days overdue",
    description: "Clear request for payment while preserving the relationship.",
    color: "amber",
    icon: "📋",
  },
  final: {
    label: "Final Notice",
    range: "22–45 days overdue",
    description: "Last message before consequences are enacted.",
    color: "orange",
    icon: "⚠️",
  },
  escalation: {
    label: "Escalation",
    range: "45+ days overdue",
    description: "Formal notice with stated consequences and deadlines.",
    color: "red",
    icon: "🚨",
  },
};

export const TONE_INFO: Record<Tone, { label: string; description: string; emoji: string }> = {
  professional: { label: "Professional", description: "Polished, corporate, by-the-book", emoji: "👔" },
  friendly: { label: "Friendly", description: "Warm, casual, relationship-first", emoji: "😊" },
  direct: { label: "Direct", description: "Straight to the point, no fluff", emoji: "🎯" },
  firm: { label: "Firm", description: "Authoritative, consequence-aware", emoji: "⚖️" },
};

export const CHANNEL_INFO: Record<Channel, { label: string; icon: string; maxLength: number }> = {
  email: { label: "Email", icon: "📧", maxLength: 1000 },
  sms: { label: "SMS", icon: "💬", maxLength: 160 },
  whatsapp: { label: "WhatsApp", icon: "📲", maxLength: 650 },
};

export const STAGE_ORDER: OverdueStage[] = ["gentle", "firm", "final", "escalation"];
