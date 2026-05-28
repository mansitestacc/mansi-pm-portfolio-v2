import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";

const Activitybeds = () => (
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
          B2B SaaS · Marketplace · 0→1
        </p>
        <div className="flex flex-col md:flex-row items-start gap-6 md:gap-12">
          <h1 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-foreground flex-1">
            Activitybeds
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed md:text-right flex-1">
            First-mover B2B travel marketplace in India-outbound — replacing opaque DMC bundling with transparent, agent-controlled inline pricing.
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div className="border-t border-border pt-6 md:pt-8 pb-8 md:pb-10">
        <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4 md:mb-5 font-body">
          Business outcomes
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-0">
          {[
            { val: "$10K", label: "MRR", sub: "in 8 months post-launch" },
            { val: "18.75%", label: "Profit increase", sub: "via supplier cost optimization" },
            { val: "75%", label: "MoM retention", sub: "avg. over 12 months" },
            { val: "$400", label: "AOV", sub: "average order value per booking" },
          ].map((m, i) => (
            <div key={m.label} className={`${i > 0 ? "md:pl-10 md:border-l md:border-border" : ""}`}>
              <p className="font-heading text-2xl md:text-4xl font-semibold text-accent tabular-nums">{m.val}</p>
              <p className="text-xs md:text-sm font-medium text-foreground mt-1 md:mt-1.5 font-body">{m.label}</p>
              <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5 md:mt-1 font-body leading-snug">{m.sub}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-border my-6" />

        <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4 md:mb-5 font-body">
          Operational depth
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-0">
          {[
            { val: "120+", label: "Agents onboarded", sub: "30 monthly active" },
            { val: "10.9%", label: "Procurement cost ↓", sub: "via supplier framework" },
            { val: "4", label: "Destinations", sub: "Bali · KL · Langkawi · Dubai" },
            { val: "₹30K", label: "Monthly savings", sub: "headcount freed via automation" },
          ].map((m, i) => (
            <div key={m.label} className={`${i > 0 ? "md:pl-10 md:border-l md:border-border" : ""}`}>
              <p className="font-heading text-2xl md:text-4xl font-semibold text-foreground/40 tabular-nums">{m.val}</p>
              <p className="text-xs md:text-sm font-medium text-muted-foreground mt-1 md:mt-1.5 font-body">{m.label}</p>
              <p className="text-[10px] md:text-xs text-muted-foreground/70 mt-0.5 md:mt-1 font-body leading-snug">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-12 md:space-y-16 pb-12 md:pb-16">

        {/* Overview */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">Overview</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">The product</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">First-mover B2B travel marketplace in India-outbound: replaced opaque DMC bundling with transparent, agent-controlled inline pricing.</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">My role</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">Solo PM — promoted from Operations Intern after 6 months. End-to-end ownership across discovery, build, GTM, and growth.</p>
            </div>
          </div>
        </div>

        {/* Challenge */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">The challenge</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">Agent pain</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">Forced into rigid packages — no ability to price components individually or control their own margins.</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">Market gap</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">High dependency on DMCs who withheld price transparency. Agents couldn't build competitive margins or differentiate.</p>
            </div>
          </div>
          <div className="border border-dashed border-border rounded-xl p-4 md:p-6">
            <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">Hypothesis</p>
            <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">Empower agents to build packages themselves with full price transparency and margin control on every component — competing on value, not just price.</p>
          </div>
        </div>

        {/* Approach */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">My approach</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="flex flex-col">
            {[
              {
                num: "Phase 1",
                title: "Discovery & product definition",
                items: [
                  <span>Surveyed 25 agents — <strong className="text-foreground font-medium">80% interest, 40% trial commitment</strong> — validated PMF before building</span>,
                  "Multi-tenant architecture (Agent / Admin / Supplier portals) + multi-currency infra (INR→IDR, MYR, SGD)",
                  "Established US entity to curb revenue leakage in cross-border payments",
                ],
              },
              {
                num: "Phase 2",
                title: "Product build & supply acquisition",
                items: [
                  "Full PRD: functional requirements, acceptance criteria, user stories and edge cases — 3 user types",
                  <span>Simultaneous supply acquisition + contract negotiations — <strong className="text-foreground font-medium">15–20% better margins than incumbents</strong></span>,
                  "Owned DB schema for dual-sided marketplace and multi-currency transaction logic",
                ],
              },
              {
                num: "Phase 3",
                title: "Launch & GTM (Jan 2023)",
                items: [
                  "Geo-targeted North Delhi — physical office presence was critical B2B trust signal",
                  <span>SATTE: <strong className="text-foreground font-medium">500 agents → 50 paying customers (10% B2B conversion)</strong></span>,
                  "Repositioned GTM: 'cheapest prices' → 'best margins for agents' — narrative shift, not just product",
                ],
              },
              {
                num: "Phase 4",
                title: "Growth & scaling",
                items: [
                  "0 → $10K MRR in 6–8 months | 4 destinations | 10+ Bali suppliers onboarded",
                  "75% MoM retention via feedback loops and supply-side quality control",
                  <span>WhatsApp automation → ₹30K/month freed, response time <strong className="text-foreground font-medium">10 min → &lt;2 min</strong></span>,
                ],
              },
            ].map((phase, idx, arr) => (
              <div key={phase.num} className={`grid grid-cols-1 md:grid-cols-[80px_200px_1fr] gap-3 md:gap-0 py-4 md:py-6 ${idx < arr.length - 1 ? "border-b border-border" : ""}`}>
                <p className="text-xs font-medium text-accent uppercase tracking-wide font-body md:pt-0.5">{phase.num}</p>
                <p className="text-xs md:text-sm font-semibold text-foreground font-body leading-snug md:pr-8">{phase.title}</p>
                <div className="flex flex-col gap-2 md:gap-3">
                  {phase.items.map((item, i) => (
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

        {/* Supplier */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">Direct business impact</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="relative bg-accent/8 border border-accent/25 rounded-xl p-6 md:p-8 overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent rounded-l-xl" />
            <div className="pl-0 md:pl-4">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-4 md:mb-6 font-body">💰 Supplier cost optimization</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8 pb-6 md:pb-8 border-b border-accent/20">
                <div>
                  <p className="font-heading text-2xl md:text-3xl font-semibold text-accent tabular-nums">10.9%</p>
                  <p className="text-xs font-medium text-foreground mt-1 font-body">Procurement cost reduction</p>
                </div>
                <div>
                  <p className="font-heading text-2xl md:text-3xl font-semibold text-accent tabular-nums">15%–20%</p>
                  <p className="text-xs font-medium text-foreground mt-1 font-body">Net margin improvement</p>
                </div>
                <div>
                  <p className="font-heading text-2xl md:text-3xl font-semibold text-accent tabular-nums">18.75%</p>
                  <p className="text-xs font-medium text-foreground mt-1 font-body">Increase in profitability</p>
                </div>
              </div>

              <div className="space-y-2 md:space-y-3">
                <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed">Our primary transfer supplier only offered rigid 12-hour and 8-hour booking blocks — inflating procurement costs with no flexibility to pass savings to agents.</p>
                <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed">I designed a multi-tiered supplier onboarding framework enabling flexible 12, 10, 8, and 6-hour booking lines, then used it to onboard a new supplier on better terms.</p>
                <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed">Framework adopted as standard for all new supplier onboarding in Bali.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Challenges */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">Key challenges</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "B2B trust is offline-first", text: "Product superiority alone doesn't close deals — credibility required in-person relationships and physical presence." },
              { title: "Supplier contracts need face time", text: "Payment credibility + direct negotiation closed contracts no platform or email chain could." },
              { title: "Multi-currency reconciliation", text: "Basis-point leakage across INR→IDR/MYR/SGD required precise transaction logic end-to-end." },
              { title: "Churn requires segmentation", text: "Price sensitivity, SPOC mismatch, service gaps — each needed a different retention lever." },
            ].map((c) => (
              <div key={c.title} className="bg-muted/40 rounded-xl p-4 md:p-5">
                <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 font-body">{c.title}</p>
                <p className="text-xs text-muted-foreground font-body leading-relaxed">{c.text}</p>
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

export default Activitybeds;
