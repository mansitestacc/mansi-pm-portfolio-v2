import { Linkedin } from "lucide-react";
import mansiImg from "@/assets/mansi-profile.jpg";
import ScrollReveal from "./ScrollReveal";

const metrics = [
  { value: "$10K", label: "MRR", sub: "in 8 months post-launch" },
  { value: "75%", label: "MoM Retention", sub: "avg. over 12 months" },
  { value: "18.75%", label: "Profit Increase", sub: "via supplier cost optimization" },
  { value: "50+", label: "Paying Customers", sub: "10% conversion from 500 SATTE leads" },
  { value: "$400", label: "AOV", sub: "average order value per booking" },
];

const Hero = () => {
  return (
    <section className="container pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="flex flex-col md:flex-row items-start gap-10 md:gap-16">
        <div className="flex-1 min-w-0">
          <ScrollReveal>
            <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4 font-body">
              Product Manager · Travel-Tech
            </p>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1] text-balance mb-4">
              Mansi Gupta
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <p className="text-lg md:text-xl text-muted-foreground font-body max-w-lg mb-2 text-pretty">
              3 years owning 0→1 in travel-tech. Scaled{" "}
              <span className="text-foreground font-medium">Activitybeds</span>{" "}
              to $10K MRR (B2B SaaS). Built and launched{" "}
              <span className="text-foreground font-medium">TomatoTrails</span>{" "}
              — a dual-revenue B2C marketplace + B2B API platform — end-to-end.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={220}>
            <div className="flex items-center gap-4 mt-4">
              <a
                href="https://www.linkedin.com/in/mansi--gupta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-warm-surface text-foreground transition-all duration-200 hover:bg-primary hover:text-primary-foreground active:scale-95"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:mansig317@gmail.com"
                className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-warm-surface text-foreground text-sm font-medium transition-all duration-200 hover:bg-primary hover:text-primary-foreground active:scale-95 font-body"
              >
                mansig317@gmail.com
              </a>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={200} className="shrink-0">
          <div className="w-40 h-40 md:w-52 md:h-52 rounded-2xl overflow-hidden shadow-lg shadow-foreground/5 ring-1 ring-foreground/5">
            <img src={mansiImg} alt="Mansi Gupta" className="w-full h-full object-cover object-top" loading="eager" />
          </div>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-14">
        {metrics.map((m, i) => (
          <ScrollReveal key={m.label} delay={300 + i * 80}>
            <div className="rounded-xl bg-warm-surface p-5 text-center transition-shadow duration-200 hover:shadow-md hover:shadow-foreground/5 h-full flex flex-col items-center justify-center gap-1">
              <p className="font-heading text-2xl md:text-3xl font-semibold tracking-tight text-accent tabular-nums">
                {m.value}
              </p>
              <p className="text-sm font-medium text-foreground font-body">{m.label}</p>
              <p className="text-xs text-muted-foreground font-body leading-tight">{m.sub}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Hero;
