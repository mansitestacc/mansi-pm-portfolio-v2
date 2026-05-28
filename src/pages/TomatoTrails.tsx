import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";

const TomatoTrails = () => (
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
          B2C Marketplace · B2B SaaS · API-first · 0→1
        </p>
        <div className="flex flex-col md:flex-row items-start gap-6 md:gap-12">
          <h1 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-foreground flex-1">
            TomatoTrails
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed md:text-right flex-1">
            Dual-revenue travel platform — B2C marketplace for direct bookings and B2B white-label API for travel businesses. Built end-to-end in 7 months.
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div className="border-t border-border pt-6 md:pt-8 pb-8 md:pb-10">

        <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4 md:mb-5 font-body">
          Traction & scale
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-0">
          {[
            { val: "250+", label: "Products verified", sub: "content + pricing personally reviewed" },
            { val: "5", label: "B2B prospects", sub: "confirmed pre-launch via cold outreach" },
            { val: "100+", label: "Companies outreached", sub: "cold calls + emails to validate API demand" },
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
          Build depth
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-0">
          {[
            { val: "7 months", label: "Build timeline", sub: "concept to live product" },
            { val: "100-page", label: "PRD · 4 personas", sub: "Customer, Supplier, Agent, Super-Admin" },
            { val: "2", label: "Interns managed", sub: "content, SEO, testing, chatbot flows" },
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">The product</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">Dual-channel travel platform: B2C marketplace for direct consumer bookings + B2B white-label API for travel agencies. API-first architecture means one supply layer serves both channels.</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">My role</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">End-to-end ownership — given full autonomy after proving 0→1 execution on Activitybeds. PRD, design, supply, GTM, and team management — all solo.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">Tech stack</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">MERN — MongoDB, Express, React, Node.js</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">Architecture</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">API-first — single supply layer serving B2C and B2B simultaneously</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-4 md:p-6">
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-2 md:mb-3 font-body">Supply</p>
              <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">250+ verified products — all content and pricing personally reviewed</p>
            </div>
          </div>
        </div>

        {/* My Role */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">My role</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="flex flex-col">
            {[
              {
                area: "Product strategy",
                title: "Specification & architecture",
                items: [
                  "100-page PRD: happy paths, edge cases, logic flows, functional requirements and acceptance criteria across 4 personas",
                  "Designed dual-inventory architecture — single supply layer serving B2C and B2B without content duplication",
                ],
              },
              {
                area: "Design",
                title: "Prototyping & design system",
                items: [
                  "4-month Figma collaboration: typography, colour system, component library and responsive layouts from scratch",
                  <span><strong className="text-foreground font-medium">15+ iteration cycles</strong> on core booking flows — every decision tied back to conversion and clarity</span>,
                  "Built interactive prototypes for stakeholder validation before any engineering effort",
                ],
              },
              {
                area: "Supply ops",
                title: "Content & supply management",
                items: [
                  <span>Curated and personally verified content, pricing and availability for <strong className="text-foreground font-medium">250+ products</strong></span>,
                  "Managed 2 interns across content writing, SEO, product testing, and chatbot flow design",
                  "Established editorial and QA standards so intern output met platform quality bar before publish",
                ],
              },
              {
                area: "B2B GTM",
                title: "Pre-launch API demand validation",
                items: [
                  "Identified B2B API as a parallel revenue channel with low marginal cost once supply was built",
                  <span>Cold outreach to <strong className="text-foreground font-medium">100+ travel companies</strong> — called and emailed decision-makers pre-launch</span>,
                  <span><strong className="text-foreground font-medium">5 warm prospects</strong> confirmed interest in integrating TomatoTrails API immediately post-launch</span>,
                ],
              },
              {
                area: "Delivery",
                title: "Agile delivery & team management",
                items: [
                  "Agile delivery on GoodDay.work: sprint planning, backlog grooming, milestone tracking, and bug triage",
                  "Managed cross-functional team (designer, developer, 2 interns) across 7-month build phase",
                  "Reduced scope creep by enforcing acceptance criteria sign-off before sprint commitment",
                ],
              },
              {
                area: "Technical",
                title: "Technical strategy",
                items: [
                  "Selected and integrated all third-party APIs: travel inventory, payments, maps, and communications",
                  "Defined DB schemas for dual-sided inventory (B2C consumer + B2B API consumer)",
                  "Translated all business logic and edge cases into engineering-ready specs for MERN dev team",
                ],
              },
            ].map((row, idx, arr) => (
              <div key={row.area} className={`grid grid-cols-1 md:grid-cols-[160px_200px_1fr] gap-3 md:gap-0 py-4 md:py-6 ${idx < arr.length - 1 ? "border-b border-border" : ""}`}>
                <p className="text-xs font-medium text-accent uppercase tracking-wide font-body md:pt-0.5">{row.area}</p>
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

export default TomatoTrails;
