import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvoiceNudge Studio — Polite, Firm, Relationship-Preserving Follow-Ups",
  description:
    "Generate professional overdue-invoice follow-up messages for email, SMS, and WhatsApp. Pick your tone, stage, and channel — we craft the words.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
