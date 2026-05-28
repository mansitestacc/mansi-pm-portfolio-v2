import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";

const QuoteBuilder = () => (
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
          Internal Tools · Efficiency · Rapid Validation
        </p>
        <div className="flex flex-col md:flex-row items-start gap-6 md:gap-12">
          <h1 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-foreground flex-1">
            Quote Builder
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed md:text-right flex-1">
            Identified a sales bottleneck, prototyped in 4 days, validated, shipped. Problem to production in 8 weeks — 40+ agents using it monthly.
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
            { val: "20→5", label: "Quote time (min)", sub: "zero calculation errors" },
            { val: "40+", label: "Monthly users", sub: "agents using the tool" },
            { val: "25→30", label: "Agents per sales rep", sub: "capacity freed via efficiency gain" },
            { val: "8 wks", label: "Problem to production", sub: "prototype → validate → ship" },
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

        {/* Problem */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">The problem</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">The friction</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">Sales team and internal ops were manually building travel package quotes — 20 minutes per quote using spreadsheets and mental math, with frequent calculation errors.</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">The hypothesis</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">Build a tool that lets agents and salespeople generate formatted PDF quotes in 5 minutes with zero calculation errors — freeing sales capacity to handle more agents.</p>
            </div>
          </div>
        </div>

        {/* How I built it */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">How I built it</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="flex flex-col">
            {[
              {
                phase: "Phase 1",
                title: "Rapid prototyping",
                items: [
                  <span>Built functional prototype using Lovable (AI-powered dev tool) in <strong className="text-foreground font-medium">4 days</strong></span>,
                  "Working interface: input activities/hotels → system calculates → outputs formatted PDF",
                ],
              },
              {
                phase: "Phase 2",
                title: "Validation",
                items: [
                  "Showed working prototype to sales team and internal operators — feedback on real product, not wireframes",
                  "Identified 2–3 edge cases from live feedback: multi-day bookings, tiered discounts",
                ],
              },
              {
                phase: "Phase 3",
                title: "Production build",
                items: [
                  "Prototype validation justified engineering investment — handed off validated spec to dev team",
                  <span>Shipped externally, deployed to production — <strong className="text-foreground font-medium">40+ agents using monthly</strong></span>,
                ],
              },
            ].map((row, idx, arr) => (
              <div key={row.phase} className={`grid grid-cols-1 md:grid-cols-[120px_200px_1fr] gap-3 md:gap-0 py-4 md:py-6 ${idx < arr.length - 1 ? "border-b border-border" : ""}`}>
                <p className="text-xs font-medium text-accent uppercase tracking-wide font-body md:pt-0.5">{row.phase}</p>
                <p className="text-xs md:text-sm font-semibold text-foreground font-body leading-snug md:pr-8">{row.title}</p>
                <div className="flex flex-col gap-2 md:gap-3">
                  {row.items.map((item, i) => (
                    <div key={i} className="flex gap-2 text-xs font-body text-muted-foreground leading-relaxed">
                      <span className="text-accent shrink-0 text-base leading-none">·</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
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

export default QuoteBuilder;
