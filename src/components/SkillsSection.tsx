import ScrollReveal from "./ScrollReveal";

const skillGroups = [
  {
    title: "Strategy & Discovery",
    items: ["Product-Market Fit", "Competitive Positioning", "User Research", "North Star Metrics", "OKRs & KPIs"],
  },
  {
    title: "Execution",
    items: ["PRD Writing", "Acceptance Criteria", "RICE Prioritization", "Roadmap Planning", "UAT Strategy"],
  },
  {
    title: "B2B & Marketplaces",
    items: ["Multi-tenant SaaS", "API-First Design", "Supply-Demand", "White-Label", "GTM Strategy"],
  },
  {
    title: "Growth & Metrics",
    items: ["GMV Tracking", "LTV / CAC", "Churn Reduction", "A/B Testing", "Checkout Conversion"],
  },
  {
    title: "Technical",
    items: ["MERN Stack", "Laravel & SQL", "API Integration", "DB Schema Design", "Multi-currency Logic"],
  },
  {
    title: "Leadership",
    items: ["Cross-functional Teams", "Agile / Scrum", "Stakeholder Alignment", "Team Management"],
  },
];

const SkillsSection = () => (
  <section className="container py-20 md:py-28">
    <div className="border-t border-border pt-14">

      <ScrollReveal>
        <div className="flex items-center gap-4 mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">Skills</p>
          <div className="flex-1 h-px bg-border" />
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {skillGroups.map((group, idx) => (
          <ScrollReveal key={group.title} delay={60 + idx * 60}>
            <div>
              <p className="text-xs font-medium text-accent uppercase tracking-wide mb-3 font-body">{group.title}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-body bg-muted/40 border border-border rounded-full px-3 py-1 text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={480}>
        <div className="border-t border-border mt-10 pt-5">
          <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-2 font-body">Tools</p>
          <p className="text-xs text-muted-foreground font-body leading-relaxed">
            Figma · Stripe · Google Workspace · WhatsApp API · Emovur · GoodDay.work · Lovable · Vercel
          </p>
        </div>
      </ScrollReveal>

    </div>
  </section>
);

export default SkillsSection;
