import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-brand-50">
      {/* Nav */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📩</span>
            <span className="font-bold text-lg text-slate-900">InvoiceNudge</span>
            <span className="text-brand-600 font-bold text-lg">Studio</span>
          </div>
          <Link
            href="/studio"
            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm sm:text-base"
          >
            Open Studio →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-12 text-center">
        <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
          Stop dreading the follow-up
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold text-slate-900 leading-tight mb-6">
          The hard part isn't sending the invoice.
          <br />
          <span className="text-brand-600">It's the follow-up.</span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
          InvoiceNudge Studio generates polite, firm, relationship-preserving follow-up messages for email, SMS, and WhatsApp —
          tuned to the overdue stage, your tone, and the customer.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/studio"
            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-lg shadow-lg shadow-brand-600/20"
          >
            Start Nudging →
          </Link>
          <Link
            href="/studio#demo"
            className="bg-white hover:bg-slate-50 text-slate-700 font-semibold px-8 py-3.5 rounded-xl transition-colors text-lg border border-slate-300"
          >
            Try Demo Workflows
          </Link>
        </div>
        <p className="text-sm text-slate-400 mt-4">No sign-up • No backend • Works in your browser</p>
      </section>

      {/* Pain Point */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="flex items-start gap-4">
            <span className="text-3xl">😅</span>
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Sound familiar?</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Your invoicing tool sent the automatic reminder. It was ignored. Now it's on you to write the awkward follow-up email —
                the one that needs to be polite enough to keep the client, firm enough to actually get paid, and not feel like begging.
              </p>
              <p className="text-slate-600 leading-relaxed">
                That's the gap InvoiceNudge fills. Not another invoice tool — the <strong>message engine</strong> for after the reminder fails.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">How it works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: "📝", title: "Enter invoice details", desc: "Customer name, invoice number, amount, due date, and any notes. Days overdue auto-calculated." },
            { icon: "🎚️", title: "Pick stage & tone", desc: "From Gentle Reminder to Escalation. Professional, Friendly, Direct, or Firm — you're in control." },
            { icon: "📋", title: "Get polished copy", desc: "Instantly generated messages for email, SMS, and WhatsApp. Copy, tweak, send. Save workflows for reuse." },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">{f.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stages */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">The four overdue stages</h2>
          <div className="space-y-4">
            {[
              { icon: "🌱", stage: "Gentle Reminder", days: "1–7 days", color: "bg-emerald-50 border-emerald-200 text-emerald-800", desc: "A soft nudge assuming the oversight was accidental." },
              { icon: "📋", stage: "Firm Follow-up", days: "8–21 days", color: "bg-amber-50 border-amber-200 text-amber-800", desc: "Clear request for payment while preserving the relationship." },
              { icon: "⚠️", stage: "Final Notice", days: "22–45 days", color: "bg-orange-50 border-orange-200 text-orange-800", desc: "Last message before consequences are enacted." },
              { icon: "🚨", stage: "Escalation", days: "45+ days", color: "bg-red-50 border-red-200 text-red-800", desc: "Formal notice with stated consequences and deadlines." },
            ].map((s) => (
              <div key={s.stage} className={`flex items-center gap-4 p-4 rounded-xl border ${s.color}`}>
                <span className="text-2xl">{s.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-bold">{s.stage}</span>
                    <span className="text-sm opacity-75">{s.days}</span>
                  </div>
                  <p className="text-sm mt-1 opacity-80">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to stop chasing and start nudging?</h2>
        <p className="text-slate-600 mb-8">Open the studio, fill in one invoice, and see how it feels.</p>
        <Link
          href="/studio"
          className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold px-10 py-4 rounded-xl transition-colors text-lg shadow-lg shadow-brand-600/20"
        >
          Open InvoiceNudge Studio →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-center text-sm text-slate-400">
          <p>InvoiceNudge Studio — MVP Demo • All data stored locally in your browser</p>
        </div>
      </footer>
    </div>
  );
}
