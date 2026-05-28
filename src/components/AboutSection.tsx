import ScrollReveal from "./ScrollReveal";

const AboutSection = () => (
  <section className="container py-20 md:py-28">
    <div className="border-t border-border pt-14">

      <ScrollReveal>
        <div className="flex items-center gap-4 mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body whitespace-nowrap">About</p>
          <div className="flex-1 h-px bg-border" />
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* Left */}
        <div>
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight leading-snug mb-8">
              Mansi Gupta.<br />
              <span className="text-accent">PM who builds products</span><br />
              people pay for.
            </h2>
          </ScrollReveal>

          <div className="flex flex-col">
            {[
              {
                label: "Ownership",
                text: "Joined as intern. Promoted to PM in 6 months. Report directly to CEO. Running two products end-to-end.",
              },
              {
                label: "Ambition",
                text: "I want to build my own company one day. Until then, I treat every product like it's mine — because it is.",
              },
              {
                label: "Strategic thinking",
                text: "Analyzed 200+ companies before building anything. Shelved my own startup idea when data said don't. Applied every finding to Activitybeds.",
              },
              {
                label: "Team leadership",
                text: "Led designers, developers, and interns across a 7-month build. Ran cross-functional sprints. Closed supplier deals in Bali in person.",
              },
            ].map((t, idx) => (
              <ScrollReveal key={t.label} delay={80 + idx * 60}>
                <div className={`py-4 flex gap-6 items-baseline ${idx === 0 ? "border-t border-border" : ""} border-b border-border`}>
                  <p className="text-xs font-medium text-accent uppercase tracking-wide font-body min-w-[130px] shrink-0">{t.label}</p>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{t.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-col justify-between">
          <ScrollReveal delay={200}>
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-3 font-body">Looking for</p>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                Roles where{" "}
                <strong className="text-foreground font-medium">founding instinct and systematic frameworks</strong>{" "}
                both matter. Scaling from seed to Series B/C. Multiple hats, real ownership, experienced team around me.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={280}>
            <div className="border-l-2 border-accent pl-4 py-1 mt-10">
              <p className="text-sm text-muted-foreground font-body leading-relaxed italic">
                I don't just build products. I build products that customers pay for and use every month.
              </p>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </div>
  </section>
);

export default AboutSection;
