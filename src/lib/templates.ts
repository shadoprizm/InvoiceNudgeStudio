import { InvoiceData, OverdueStage, Tone, Channel } from "@/types";

function getDaysOverdue(dueDate: string): number {
  if (!dueDate) return 0;
  const due = new Date(dueDate);
  const today = new Date();
  const diff = Math.floor((today.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

function formatAmount(amount: string): string {
  if (!amount) return "$0.00";
  const num = parseFloat(amount);
  if (isNaN(num)) return amount;
  return num.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "N/A";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function calculateDaysOverdue(dueDate: string): number {
  return getDaysOverdue(dueDate);
}

// ── EMAIL TEMPLATES ──────────────────────────────────────────────

const emailTemplates: Record<OverdueStage, Record<Tone, (d: TemplateData) => string>> = {
  gentle: {
    professional: (d) => `Subject: Invoice ${d.invoiceNumber} – Payment Reminder

Dear ${d.customerName},

I hope this message finds you well. I'm writing to gently remind you that Invoice ${d.invoiceNumber} for ${d.amountFormatted}, due on ${d.dueDateFormatted}, is currently ${d.daysOverdue} day${d.daysOverdue === 1 ? "" : "s"} overdue.

I understand that things can slip through the cracks, so I wanted to bring this to your attention in case it was an oversight. The invoice can be settled via the usual payment method.

${d.notesLine}Thank you for your prompt attention to this matter. Please don't hesitate to reach out if you have any questions.

Warm regards,
${d.senderName}`,

    friendly: (d) => `Subject: Quick reminder about Invoice ${d.invoiceNumber} 😊

Hi ${d.customerName},

Hope you're doing great! Just a friendly nudge that Invoice ${d.invoiceNumber} (${d.amountFormatted}) was due on ${d.dueDateFormatted} — that's ${d.daysOverdue} day${d.daysOverdue === 1 ? "" : "s"} ago now.

No worries at all if it just slipped through — I know how busy things get! Whenever you get a chance to process it, that'd be wonderful.

${d.notesLine}Thanks so much, and let me know if you need anything from my end!

Cheers,
${d.senderName}`,

    direct: (d) => `Subject: Invoice ${d.invoiceNumber} – ${d.amountFormatted} – ${d.daysOverdue} days overdue

Hi ${d.customerName},

Invoice ${d.invoiceNumber} for ${d.amountFormatted} was due on ${d.dueDateFormatted} and is ${d.daysOverdue} days overdue.

Please process payment at your earliest convenience.

${d.notesLine}Let me know if there's an issue.

Best,
${d.senderName}`,

    firm: (d) => `Subject: ACTION REQUIRED: Invoice ${d.invoiceNumber} – Payment ${d.daysOverdue} Days Overdue

Dear ${d.customerName},

This is a formal reminder that Invoice ${d.invoiceNumber} for ${d.amountFormatted}, due ${d.dueDateFormatted}, remains unpaid at ${d.daysOverdue} days overdue.

Your account now requires immediate attention. Please remit payment within 3 business days of this notice.

${d.notesLine}If payment has already been sent, please disregard this notice and provide the remittance details so I may update my records.

Regards,
${d.senderName}`,
  },

  firm: {
    professional: (d) => `Subject: SECOND REMINDER: Invoice ${d.invoiceNumber} – ${d.amountFormatted}

Dear ${d.customerName},

Despite my previous communication on ${d.prevStageDate}, Invoice ${d.invoiceNumber} for ${d.amountFormatted}, originally due on ${d.dueDateFormatted}, remains outstanding at ${d.daysOverdue} days overdue.

I value our working relationship and want to resolve this amicably. Could you please confirm receipt of this invoice and provide a timeline for payment?

${d.notesLine}I would appreciate a response within 5 business days so we can keep things on track.

Best regards,
${d.senderName}`,

    friendly: (d) => `Subject: Checking in again — Invoice ${d.invoiceNumber}

Hey ${d.customerName},

I reached out a little while back about Invoice ${d.invoiceNumber} (${d.amountFormatted}) and wanted to follow up since it's now ${d.daysOverdue} days past the ${d.dueDateFormatted} due date.

I totally understand if things are tight right now — I'm happy to discuss a payment plan if that helps. I just need to know where things stand so I can plan on my end too.

${d.notesLine}Could you shoot me a quick reply with when I can expect payment? Really appreciate it!

Best,
${d.senderName}`,

    direct: (d) => `Subject: FOLLOW-UP: Invoice ${d.invoiceNumber} – ${d.amountFormatted} – ${d.daysOverdue} days overdue

${d.customerName},

This is my second follow-up regarding Invoice ${d.invoiceNumber} for ${d.amountFormatted} (due ${d.dueDateFormatted}). It is now ${d.daysOverdue} days overdue.

I need payment or a concrete payment date by end of this week.

${d.notesLine}Please respond promptly.

${d.senderName}`,

    firm: (d) => `Subject: URGENT: Invoice ${d.invoiceNumber} – ${d.daysOverdue} Days Overdue – Action Required

Dear ${d.customerName},

Invoice ${d.invoiceNumber} for ${d.amountFormatted} is now ${d.daysOverdue} days overdue despite previous reminders.

This matter requires your immediate attention. I expect payment within 5 business days, or a written commitment to a payment schedule by close of business tomorrow.

Failure to respond may result in additional charges per our agreed terms and could affect our ongoing working relationship.

${d.notesLine}Please treat this with the urgency it requires.

Sincerely,
${d.senderName}`,
  },

  final: {
    professional: (d) => `Subject: FINAL NOTICE: Invoice ${d.invoiceNumber} – ${d.amountFormatted}

Dear ${d.customerName},

This is my final notice regarding Invoice ${d.invoiceNumber} for ${d.amountFormatted}, which is now ${d.daysOverdue} days overdue (original due date: ${d.dueDateFormatted}).

Despite multiple reminders, this invoice remains unpaid. I must respectfully request that payment be made within 7 calendar days of this notice.

If there is a dispute or concern with this invoice, please contact me immediately so we can resolve it. Otherwise, please remit the full balance.

${d.notesLine}I hope we can resolve this matter professionally and avoid further escalation.

Regards,
${d.senderName}`,

    friendly: (d) => `Subject: Important — need to get Invoice ${d.invoiceNumber} sorted

Hi ${d.customerName},

I really don't like sending these messages, but Invoice ${d.invoiceNumber} (${d.amountFormatted}) is now ${d.daysOverdue} days overdue, and I've reached the point where I need to ask for your help getting this closed out.

I've reached out a few times and haven't heard back, so I wanted to make sure you received everything. If there's a problem — any problem — please let me know and we'll figure it out together.

I need to get this resolved within the next week. Can you confirm payment is on the way?

${d.notesLine}Thanks for understanding, ${d.customerName}. I value our relationship and want to work through this.

All the best,
${d.senderName}`,

    direct: (d) => `Subject: FINAL NOTICE: Invoice ${d.invoiceNumber} – ${d.amountFormatted} – ${d.daysOverdue} days

${d.customerName},

This is my final notice for Invoice ${d.invoiceNumber} (${d.amountFormatted}), ${d.daysOverdue} days overdue.

Payment is due within 7 days. After that, I will need to explore other options to recover this amount.

${d.notesLine}Contact me immediately if you want to discuss payment arrangements.

${d.senderName}`,

    firm: (d) => `Subject: FINAL NOTICE – Legal Action May Follow: Invoice ${d.invoiceNumber}

Dear ${d.customerName},

Take notice that Invoice ${d.invoiceNumber} for ${d.amountFormatted}, now ${d.daysOverdue} days overdue, is subject to further collection action if not resolved within 7 calendar days.

This is my final communication before escalating this matter. I have made multiple attempts to resolve this amicably.

Payment in full is required within 7 days, or a formal payment agreement must be in writing by that date. After this period, I reserve the right to:
• Engage a collections agency
• Apply late payment penalties per our terms
• Suspend all ongoing services

${d.notesLine}This is a serious matter that requires your immediate response.

Sincerely,
${d.senderName}`,
  },

  escalation: {
    professional: (d) => `Subject: NOTICE OF ESCALATION: Invoice ${d.invoiceNumber} – ${d.amountFormatted}

Dear ${d.customerName},

Invoice ${d.invoiceNumber} for ${d.amountFormatted}, originally due on ${d.dueDateFormatted}, is now ${d.daysOverdue} days overdue. All previous attempts to resolve this have gone unanswered.

Effective immediately, the following actions are being taken:
1. Late payment penalties are being applied per our service agreement
2. This account has been flagged for collections
3. All ongoing services have been suspended pending full payment

To stop further action, full payment of ${d.amountFormatted} (plus applicable late fees) must be received within 5 business days.

${d.notesLine}This matter will proceed to formal collections if not resolved by the stated deadline.

Sincerely,
${d.senderName}`,

    friendly: (d) => `Subject: I have to escalate Invoice ${d.invoiceNumber} — but I'd rather not

Hi ${d.customerName},

This is honestly the last message I wanted to send. Invoice ${d.invoiceNumber} (${d.amountFormatted}) is ${d.daysOverdue} days overdue now, and after reaching out multiple times, I haven't received a response.

I've held off as long as I can, but I now have to formally escalate this. Late fees are being applied, and I'm preparing to hand this over to a collections partner.

Here's the thing — if you reach out TODAY, we can still work this out. A payment plan, a partial payment, even just a phone call. I'd much rather solve this with you than through a third party.

Please, get in touch before ${d.deadlineDate}.

${d.notesLine}I'm pulling for you here, but I need you to meet me halfway.

${d.senderName}`,

    direct: (d) => `Subject: ESCALATION NOTICE: Invoice ${d.invoiceNumber} – ${d.amountFormatted}

${d.customerName},

Invoice ${d.invoiceNumber} (${d.amountFormatted}) is ${d.daysOverdue} days overdue. This is now escalated.

• Late fees applied
• Account suspended
• Collections process initiated

Full payment within 5 business days stops further action. No response = automatic escalation to collections.

${d.notesLine}${d.senderName}`,

    firm: (d) => `Subject: FORMAL NOTICE OF COLLECTION ACTION: Invoice ${d.invoiceNumber}

Dear ${d.customerName},

Formal notice is hereby given that Invoice ${d.invoiceNumber} for ${d.amountFormatted}, now ${d.daysOverdue} days overdue, has been referred for collection.

All previous notices and reminders have been ignored. The following actions are now in effect:

1. Late fees and interest charges have been applied per our agreement and applicable law
2. This account has been referred to an external collections agency
3. Legal action is being evaluated
4. All services have been permanently suspended

The total amount now due includes all accrued penalties. To halt the collections process, full payment must be received within 5 business days of the date of this notice.

This is a formal demand for payment. All future correspondence should be in writing.

${d.notesLine}Sincerely,
${d.senderName}`,
  },
};

// ── SMS TEMPLATES ────────────────────────────────────────────────

const smsTemplates: Record<OverdueStage, Record<Tone, (d: TemplateData) => string>> = {
  gentle: {
    professional: (d) => `Hi ${d.customerName}, this is a friendly reminder that Invoice ${d.invoiceNumber} (${d.amountFormatted}) was due ${d.dueDateFormatted}. Please process at your convenience. Thank you!`,
    friendly: (d) => `Hi ${d.customerName}! 👋 Just a quick reminder that Invoice ${d.invoiceNumber} (${d.amountFormatted}) is ${d.daysOverdue} day${d.daysOverdue === 1 ? "" : "s"} overdue. No rush — just didn't want it to slip through the cracks! Thanks 😊`,
    direct: (d) => `Reminder: Invoice ${d.invoiceNumber} for ${d.amountFormatted} was due ${d.dueDateFormatted} (${d.daysOverdue}d overdue). Please process payment. Thanks.`,
    firm: (d) => `Notice: Invoice ${d.invoiceNumber} (${d.amountFormatted}) is ${d.daysOverdue} days overdue. Please remit payment within 3 business days. Reply to confirm.`,
  },
  firm: {
    professional: (d) => `Hi ${d.customerName}, following up on Invoice ${d.invoiceNumber} (${d.amountFormatted}), now ${d.daysOverdue} days overdue. Please confirm payment timeline within 5 business days. Thank you.`,
    friendly: (d) => `Hey ${d.customerName}! Checking in on Invoice ${d.invoiceNumber} (${d.amountFormatted}) — it's ${d.daysOverdue} days overdue now. Could you let me know when to expect payment? Happy to discuss a plan! 🙏`,
    direct: (d) => `2nd reminder: Invoice ${d.invoiceNumber} (${d.amountFormatted}), ${d.daysOverdue}d overdue. Need payment or a payment date by end of week. Please respond.`,
    firm: (d) => `URGENT: Invoice ${d.invoiceNumber} (${d.amountFormatted}), ${d.daysOverdue} days overdue. Payment required within 5 business days or further action will follow. Respond ASAP.`,
  },
  final: {
    professional: (d) => `FINAL NOTICE: Invoice ${d.invoiceNumber} (${d.amountFormatted}), ${d.daysOverdue} days overdue. Payment required within 7 days to avoid escalation. Please contact me immediately.`,
    friendly: (d) => `Hi ${d.customerName} — Invoice ${d.invoiceNumber} (${d.amountFormatted}) is ${d.daysOverdue}d overdue. This is my last message before I have to escalate. Can we sort this out this week? 🙏`,
    direct: (d) => `FINAL NOTICE: Invoice ${d.invoiceNumber} (${d.amountFormatted}), ${d.daysOverdue}d overdue. Pay within 7 days or I escalate. Contact me NOW.`,
    firm: (d) => `FINAL NOTICE: Invoice ${d.invoiceNumber} (${d.amountFormatted}), ${d.daysOverdue} days overdue. Legal/collections action in 7 days if unpaid. Respond immediately.`,
  },
  escalation: {
    professional: (d) => `ESCALATION: Invoice ${d.invoiceNumber} (${d.amountFormatted}), ${d.daysOverdue} days overdue. Late fees applied. Account suspended. Full payment within 5 business days to halt collections.`,
    friendly: (d) => `${d.customerName}, Invoice ${d.invoiceNumber} (${d.amountFormatted}) is now ${d.daysOverdue}d overdue & escalated. Late fees + collections started. PLEASE reach out — we can still fix this if you call today 🙏`,
    direct: (d) => `ESCALATED: Invoice ${d.invoiceNumber} (${d.amountFormatted}). ${d.daysOverdue}d overdue. Late fees + collections in progress. Full payment in 5 days stops it. No response = auto-escalation.`,
    firm: (d) => `FORMAL COLLECTION NOTICE: Invoice ${d.invoiceNumber} (${d.amountFormatted}), ${d.daysOverdue}d overdue. Referred to collections. Legal action evaluated. Full payment in 5 days to halt.`,
  },
};

// ── WHATSAPP TEMPLATES ───────────────────────────────────────────

const whatsappTemplates: Record<OverdueStage, Record<Tone, (d: TemplateData) => string>> = {
  gentle: {
    professional: (d) => `Hello ${d.customerName} 👋

This is a gentle reminder regarding Invoice ${d.invoiceNumber} for ${d.amountFormatted}, which was due on ${d.dueDateFormatted} (${d.daysOverdue} day${d.daysOverdue === 1 ? "" : "s"} overdue).

I understand this may have been overlooked. Please feel free to process it at your earliest convenience.

${d.notesLine}Thank you! 🙏`,
    friendly: (d) => `Hey ${d.customerName}! 😊

Just dropping a quick note about Invoice ${d.invoiceNumber} (${d.amountFormatted}) — it's been ${d.daysOverdue} day${d.daysOverdue === 1 ? "" : "s"} since it was due on ${d.dueDateFormatted}.

No stress if it just slipped your mind! Whenever you get a chance to sort it, that'd be amazing 💜

${d.notesLine}Thanks so much!`,
    direct: (d) => `Hi ${d.customerName} — Invoice ${d.invoiceNumber} for ${d.amountFormatted} is ${d.daysOverdue} days overdue (due ${d.dueDateFormatted}).

Please process payment when you can. Thanks!`,
    firm: (d) => `*Notice:* Invoice ${d.invoiceNumber}

Hi ${d.customerName}, Invoice ${d.invoiceNumber} (${d.amountFormatted}) is ${d.daysOverdue} days overdue.

Please remit payment within 3 business days.

Reply to confirm receipt ✅`,
  },
  firm: {
    professional: (d) => `Hello ${d.customerName},

Following up on Invoice ${d.invoiceNumber} for ${d.amountFormatted}, now ${d.daysOverdue} days overdue (due ${d.dueDateFormatted}).

I value our partnership and want to get this resolved. Could you please confirm when payment will be processed?

${d.notesLine}I'd appreciate a response within 5 business days.

Thank you 🙏`,
    friendly: (d) => `Hey ${d.customerName}! 👋

Reaching out again about Invoice ${d.invoiceNumber} (${d.amountFormatted}) — it's ${d.daysOverdue} days overdue now.

I know things happen, so if you need to work out a payment plan, I'm totally open to it! Just need to know where we stand so I can plan too 📅

${d.notesLine}Could you shoot me a quick reply? Appreciate you! 🙏`,
    direct: (d) => `*2nd Follow-up: Invoice ${d.invoiceNumber}*

${d.customerName} — Invoice ${d.invoiceNumber} (${d.amountFormatted}), ${d.daysOverdue} days overdue.

Need payment or a confirmed date by end of week. Please respond.`,
    firm: (d) => `*URGENT: Invoice ${d.invoiceNumber}*

Dear ${d.customerName},

Invoice ${d.invoiceNumber} (${d.amountFormatted}) is ${d.daysOverdue} days overdue.

⚠️ Payment required within 5 business days.
⚠️ Failure to respond may result in late fees.

Please confirm receipt and payment timeline.`,
  },
  final: {
    professional: (d) => `*FINAL NOTICE: Invoice ${d.invoiceNumber}*

Dear ${d.customerName},

Invoice ${d.invoiceNumber} (${d.amountFormatted}) is now ${d.daysOverdue} days overdue. This is my final notice before escalation.

Payment within 7 days, or please contact me to discuss.

${d.notesLine}I hope we can resolve this promptly 🙏`,
    friendly: (d) => `Hi ${d.customerName} 🙏

I really don't want to do this, but Invoice ${d.invoiceNumber} (${d.amountFormatted}) is ${d.daysOverdue} days overdue and this is my last message before I have to escalate.

I've reached out a few times with no response. If *anything* is going on, please tell me — we'll figure it out together 💬

I need this sorted within a week. Are you there?

${d.notesLine}Thanks for understanding — I value our relationship ❤️`,
    direct: (d) => `*FINAL NOTICE*

Invoice ${d.invoiceNumber} — ${d.amountFormatted} — ${d.daysOverdue}d overdue.

⏰ 7 days to pay or I escalate.
📞 Contact me if you want to arrange payment.`,
    firm: (d) => `*⚠️ FINAL NOTICE — Invoice ${d.invoiceNumber}*

${d.customerName},

Invoice ${d.invoiceNumber} (${d.amountFormatted}) is ${d.daysOverdue} days overdue.

This is your final notice before:
• Collections agency engagement
• Late fee application
• Service suspension

*Full payment within 7 days required.* Please confirm immediately.`,
  },
  escalation: {
    professional: (d) => `*⚠️ NOTICE OF ESCALATION*

Dear ${d.customerName},

Invoice ${d.invoiceNumber} (${d.amountFormatted}) is ${d.daysOverdue} days overdue and is now escalated.

• Late fees applied
• Account suspended
• Collections process initiated

Full payment within 5 business days to halt further action.

${d.notesLine}Sincerely,
${d.senderName}`,
    friendly: (d) => `${d.customerName} 🙏💔

I have to escalate Invoice ${d.invoiceNumber} (${d.amountFormatted}), ${d.daysOverdue} days overdue. Late fees + collections are now active.

But here's the thing — *if you reach out TODAY, we can still fix this.* A payment plan, a partial payment, just a conversation. I'd so much rather work it out with you than through a collections team.

Please respond before ${d.deadlineDate} 🙏

${d.notesLine}`,
    direct: (d) => `*🚨 ESCALATED*

Invoice ${d.invoiceNumber} — ${d.amountFormatted} — ${d.daysOverdue}d overdue.

• Late fees applied
• Collections started
• Account suspended

Full payment in 5 days = stops further action. No response = automatic escalation.`,
    firm: (d) => `*🚨 FORMAL COLLECTION NOTICE*

Invoice ${d.invoiceNumber} — ${d.amountFormatted}

${d.customerName}, this account has been referred for collection.

• Late fees + interest applied
• External collections engaged
• Legal action under evaluation
• Services permanently suspended

*Full payment (incl. penalties) within 5 business days* to halt the process. All further communication must be in writing.`,
  },
};

// ── DATA TYPES & GENERATOR ───────────────────────────────────────

interface TemplateData {
  customerName: string;
  invoiceNumber: string;
  amountFormatted: string;
  dueDateFormatted: string;
  daysOverdue: number;
  notesLine: string;
  senderName: string;
  prevStageDate: string;
  deadlineDate: string;
}

function getDeadlineDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function getPrevStageDate(daysOverdue: number): string {
  const d = new Date();
  d.setDate(d.getDate() - Math.max(1, daysOverdue - 7));
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function buildTemplateData(invoice: InvoiceData): TemplateData {
  const daysOverdue = getDaysOverdue(invoice.dueDate);
  return {
    customerName: invoice.customerName || "[Customer Name]",
    invoiceNumber: invoice.invoiceNumber || "[INV-000]",
    amountFormatted: formatAmount(invoice.amount),
    dueDateFormatted: formatDate(invoice.dueDate),
    daysOverdue,
    notesLine: invoice.notes ? `Note: ${invoice.notes}\n\n` : "",
    senderName: "[Your Name]",
    prevStageDate: getPrevStageDate(daysOverdue),
    deadlineDate: getDeadlineDate(5),
  };
}

export function generateCopy(invoice: InvoiceData, channel: Channel): string {
  const data = buildTemplateData(invoice);
  const templateFn = (() => {
    switch (channel) {
      case "email": return emailTemplates[invoice.stage][invoice.tone];
      case "sms": return smsTemplates[invoice.stage][invoice.tone];
      case "whatsapp": return whatsappTemplates[invoice.stage][invoice.tone];
    }
  })();
  return templateFn(data).trim();
}

export function generateAllCopy(invoice: InvoiceData): Record<Channel, string> {
  return {
    email: generateCopy(invoice, "email"),
    sms: generateCopy(invoice, "sms"),
    whatsapp: generateCopy(invoice, "whatsapp"),
  };
}

export function generateCsv(workflows: { name: string; data: InvoiceData }[]): string {
  const headers = ["Workflow Name", "Customer Name", "Invoice Number", "Amount", "Due Date", "Days Overdue", "Stage", "Tone", "Notes"];
  const rows = workflows.map((w) => {
    const d = w.data;
    const days = getDaysOverdue(d.dueDate);
    return [
      escapeCsv(w.name),
      escapeCsv(d.customerName),
      escapeCsv(d.invoiceNumber),
      escapeCsv(d.amount),
      escapeCsv(d.dueDate),
      days.toString(),
      escapeCsv(d.stage),
      escapeCsv(d.tone),
      escapeCsv(d.notes),
    ].join(",");
  });
  return [headers.join(","), ...rows].join("\n");
}

function escapeCsv(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
