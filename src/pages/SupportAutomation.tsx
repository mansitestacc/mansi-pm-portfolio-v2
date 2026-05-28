import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";

const SupportAutomation = () => (
  <main className="min-h-screen">
    <div className="container px-4 md:px-6">

      {/* Back top */}
      <div className="py-5 border-b border-border">
        <a href="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors font-body">
          <ArrowLeft size={16} />
          Back to Portfolio
        </a>
      </div>

      {/* Hero */}
      <div className="py-8 md:py-14">
        <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4 md:mb-5 font-body">
          Operations · Chatbot · Cost Optimization
        </p>
        <div className="flex flex-col md:flex-row items-start gap-6 md:gap-12">
          <h1 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-foreground flex-1">
            Support Automation
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed md:text-right flex-1">
            Replaced 10 daily WhatsApp groups with structured automation — freed ₹30K/month headcount and cut response time from 10 min to under 2 min.
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div className="border-t border-border pt-6 md:pt-8 pb-8 md:pb-10">
        <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4 md:mb-5 font-body">
          Impact
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-0">
          {[
            { val: "70%", label: "Self-service resolution", sub: "queries resolved without human intervention" },
            { val: "10→<2", label: "Response time (min)", sub: "via automated chatbot flows + templates" },
            { val: "₹30K", label: "Monthly savings", sub: "1 headcount freed, reinvested in product" },
            { val: "6 mo", label: "In ops before building", sub: "automation designed from lived experience" },
          ].map((m, i) => (
            <div key={m.label} className={`${i > 0 ? "md:pl-10 md:border-l md:border-border" : ""}`}>
              <p className="font-heading text-2xl md:text-4xl font-semibold text-accent tabular-nums">{m.val}</p>
              <p className="text-xs md:text-sm font-medium text-foreground mt-1 md:mt-1.5 font-body">{m.label}</p>
              <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5 md:mt-1 font-body leading-snug">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-12 md:space-y-16 pb-12 md:pb-16">

        {/* Context */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">Context</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">The situation</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">Travel agent support ran across 10 WhatsApp groups daily — each containing agent, customer, SPOC, ground team, and supplier. Privacy violations, no accountability, no SLA visibility.</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">The cost</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">One full-time employee managing pure chaos. No tracking of resolution times, issue categories, or repeat queries. Support was a black hole with no measurable output.</p>
            </div>
          </div>
        </div>

        {/* The Insight */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">The insight</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="relative bg-accent/8 border border-accent/25 rounded-xl p-6 md:p-8 overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent rounded-l-xl" />
            <div className="pl-0 md:pl-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-3 md:mb-4 font-body">Before designing anything, I spent 6 months inside the chaos</p>
              <div className="space-y-2 md:space-y-3">
                <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed">Manually handled support across all WhatsApp groups — catalogued every query type, resolution path, and escalation pattern.</p>
                <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed">Pattern identified: <strong className="text-foreground font-medium">70% of queries were repetitive</strong> — booking confirmations, pickup times, activity details. Solvable without any human involvement.</p>
                <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed">This meant the problem wasn't headcount. <strong className="text-foreground font-medium">It was structure.</strong></p>
              </div>
            </div>
          </div>
        </div>

        {/* What I Built */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">What I built</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">Platform</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">Implemented Emovur (WhatsApp API) — agents and suppliers connected on the backend, customers stayed on regular WhatsApp. No app download required — critical for adoption.</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">Automation design</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">Chatbot flows built from real field edge cases, not assumptions. Booking confirmations, pickup times, activity details, FAQs — all automated. Complex issues escalated with full context.</p>
            </div>
          </div>
        </div>

        {/* Key Learning */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">Key learning</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="border border-dashed border-border rounded-xl p-6 md:p-8">
            <p className="text-xs font-medium text-accent uppercase tracking-wide mb-3 font-body">The principle</p>
            <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed italic">You can't automate what you don't understand. <strong className="text-foreground font-medium not-italic">6 months in ops revealed edge cases and use patterns no stakeholder interview would surface.</strong> Empathy for the problem comes from living it.</p>
          </div>
        </div>

      </div>

      {/* Back bottom */}
      <div className="py-6 border-t border-border">
        <a href="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors font-body">
          <ArrowLeft size={16} />
          Back to Portfolio
        </a>
      </div>

    </div>
    <Footer />
  </main>
);

export default SupportAutomation;
