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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">

        {/* Left */}
        <div>
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight leading-snug mb-8">
              I didn't learn PM.<br />
              <span className="text-accent italic">I lived it.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6">
              MBA in Operations — then joined <strong className="text-foreground font-medium">Activitybeds in July 2022</strong> as an intern. 4 years in, I'm running two products end-to-end with full accountability — strategy, decisions, execution, all of it, directly under the CEO. Startups are where I belong. If you're building something from scratch and need someone who'll own it like it's theirs — I'm your person.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <div className="border-l-2 border-accent pl-4 py-1">
              <p className="text-sm text-muted-foreground font-body leading-relaxed italic">
                I want to work where ownership is real, the problem is hard, and the team moves fast. I've done it — I'm looking to do it again, at scale.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Right */}
        <div className="flex flex-col justify-start">
          <ScrollReveal delay={200}>
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-accent mb-3 font-body">What drives me</p>
              <div className="flex flex-col">
                {[
                  {
                    label: "CEO-proximate",
                    text: "Reported directly to CEO. Full accountability from day one — strategy, decisions, execution.",
                  },
                  {
                    label: "Research-first",
                    text: "Analyzed 200+ companies before building anything. Shelved my own startup idea when data said don't.",
                  },
                  {
                    label: "Team lead",
                    text: "Led cross-functional teams — designer, dev, 2 interns — across a 7-month 0→1 build.",
                  },
                  {
                    label: "Operator instinct",
                    text: "Lived through manual chaos for 6 months before building the solution. Automation designed from inside the problem.",
                  },
                  {
                    label: "Full ownership",
                    text: "PRD, design, supply ops, GTM, and growth — all solo. I don't hand off and disappear.",
                  },
                ].map((item, idx) => (
                  <ScrollReveal key={item.label} delay={240 + idx * 60}>
                    <div className={`py-3 flex gap-3 items-baseline border-b border-border ${idx === 0 ? "border-t" : ""}`}>
                      <p className="text-xs font-medium text-accent uppercase tracking-wide font-body min-w-[110px] shrink-0">{item.label}</p>
                      <p className="text-xs text-muted-foreground font-body leading-relaxed">{item.text}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </div>
  </section>
);

export default AboutSection;
