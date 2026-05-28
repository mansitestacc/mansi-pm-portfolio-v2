import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import researchMarket from "@/assets/research-market.webp";
import researchMvp from "@/assets/research-mvp.webp";
import researchLlc from "@/assets/research-llc.webp";

const tabs = [
  { label: "Market Analysis", img: researchMvp, desc: "200+ companies analyzed across B2C, B2B, corporate" },
  { label: "MVP", img: researchMarket, desc: "Feature prioritization framework" },
  { label: "PG Comparison", img: researchLlc, desc: "Payment gateway comparison research" },
];

const MarketResearch = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="container py-20">
      <div className="border-t border-border pt-14">

        <ScrollReveal>
          <div className="flex items-center gap-4 mb-10">
            <p className="text-xs font-medium tracking-widest uppercase text-accent font-body whitespace-nowrap">
              Personal project · Independent research
            </p>
            <div className="flex-1 h-px bg-border" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-5 gap-16 items-center">

          {/* Left – 3/5 */}
          <div className="col-span-3">
            <ScrollReveal>
              <h2 className="font-heading text-2xl font-semibold text-accent tracking-tight mb-1">
                Travel-Tech Market Research
              </h2>
              <p className="text-xs text-muted-foreground font-body mb-5 tracking-wide">
                200+ companies · feature prioritization · MVP evaluation · US entity research
              </p>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6 max-w-lg">
                I was planning to build my own product — an end-to-end travel super app. Before writing a line of code, I did what a funded team would do: analyzed 200+ companies, built a feature prioritization framework, and researched US entity formation.{" "}
                <strong className="text-foreground font-medium">The research told me not to build it.</strong>{" "}
                I shelved my own idea based on data — and applied every learning to Activitybeds instead.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={140}>
              <p className="text-xs font-medium tracking-widest uppercase text-accent mb-3 font-body">
                Key insights from the research
              </p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {[
                  { title: "Specialization wins", text: "GetYourGuide, Klook, Booking.com solved ONE problem brilliantly. Super apps struggled with focus and unit economics." },
                  { title: "Giants own distribution", text: "Winner-take-most dynamics. Competing head-on requires massive capital with compressing margins." },
                  { title: "Discovery has no clear monetization", text: "LLM itinerary planning is table stakes. Mindtrip executing better with unclear revenue model." },
                  { title: "B2B supply plays win", text: "Companies serving agents and suppliers (Agoda, TBO, Travelopro) had defensible unit economics." },
                ].map((f) => (
                  <div key={f.title} className="bg-muted/40 rounded-xl p-4">
                    <p className="text-xs font-medium text-foreground mb-1 font-body">{f.title}</p>
                    <p className="text-xs text-muted-foreground font-body leading-relaxed">{f.text}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="border-l-2 border-accent pl-4 py-1">
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  Shelved the super app. Applied every learning to Activitybeds —{" "}
                  <strong className="text-foreground font-medium">built B2B-first, single destination focus, supply-side moat from day one.</strong>{" "}
                  Every major strategic decision traces back to a finding here.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right – 2/5 – interactive browser + CTA */}
          <ScrollReveal delay={160} className="col-span-2">
            <div className="rounded-xl overflow-hidden border border-border shadow-lg shadow-foreground/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-foreground/8 mb-4">
              {/* Browser bar */}
              <div className="bg-muted/60 px-3 py-2 flex items-center gap-2 border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                  <div className="w-2 h-2 rounded-full bg-[#febc2e]" />
                  <div className="w-2 h-2 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex-1 bg-background/70 rounded px-2 py-0.5 text-[10px] text-muted-foreground font-body truncate">
                  docs.google.com · TRAVEL SUPERAPP · {tabs[activeTab].label}
                </div>
              </div>

              {/* Screenshot */}
              <div className="overflow-hidden h-52 relative">
                {tabs.map((tab, i) => (
                  <img
                    key={tab.label}
                    src={tab.img}
                    alt={tab.label}
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 ${
                      i === activeTab ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>

              {/* Tab pills */}
              <div className="bg-muted/40 px-3 py-2.5 border-t border-border">
                <div className="flex flex-wrap gap-1.5 mb-1.5">
                  {tabs.map((tab, i) => (
                    <button
                      key={tab.label}
                      onClick={() => setActiveTab(i)}
                      className={`text-[10px] font-medium px-2.5 py-1 rounded font-body transition-all duration-200 cursor-pointer ${
                        i === activeTab
                          ? "bg-accent text-white shadow-sm"
                          : "bg-background text-muted-foreground border border-border hover:border-accent hover:text-accent"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                  <span className="text-[10px] text-muted-foreground font-body px-1 py-1 self-center">+8 more tabs</span>
                </div>
                <p className="text-[10px] text-muted-foreground font-body">{tabs[activeTab].desc}</p>
              </div>
            </div>

            {/* CTA below photo */}
            <div className="flex items-center gap-3">
              <a
                href="https://docs.google.com/spreadsheets/d/1bK3HXv6vG8rQNwaQMsPFn_09RxHCfnT4SwpWk8tK0FA/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-white text-xs font-medium px-4 py-2.5 rounded-lg hover:bg-accent/90 transition-colors font-body whitespace-nowrap"
              >
                📊 View Full Research →
              </a>
              <p className="text-xs text-muted-foreground font-body leading-relaxed">
                Google Sheet · 200+ companies<br />
                feature matrices · MVP evaluation
              </p>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};

export default MarketResearch;
