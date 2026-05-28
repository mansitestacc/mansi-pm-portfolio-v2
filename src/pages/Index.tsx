import Hero from "@/components/Hero";
import PreviewCard from "@/components/PreviewCard";
import SkillsSection from "@/components/SkillsSection";
import AboutSection from "@/components/AboutSection";
import MarketResearch from "@/components/MarketResearch";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const Index = () => (
  <main className="min-h-screen">
    <Hero />

    <section id="projects" className="container py-16">
      <ScrollReveal>
        <h2 className="font-heading text-2xl md:text-3xl font-semibold tracking-tight mb-8">
          Featured Projects
        </h2>
      </ScrollReveal>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <PreviewCard
          to="/case-study/activitybeds"
          emoji="🏢"
          title="Activitybeds B2B Platform"
          subtitle="Disrupting Package-Based Travel Booking with Inline Pricing"
          tags="B2B SaaS • Marketplace • 0→1"
          quickStats="$10K MRR | 18.75% Profit Increase | 120+ Agents | 75% Retention"
          highlights={[
            "0→$10K MRR in 6-8 months — first B2B inline pricing platform in India-outbound travel",
            "Supplier cost optimization: 10.9% procurement cost reduction, margin improved 15%→20%",
            "Offline GTM at SATTE: 500 agents engaged → 50 paying customers (10% B2B conversion)",
            "Support automation: freed ₹30K/month headcount, eliminated manual WhatsApp group chaos",
          ]}
          featured
          delay={80}
        />
        <PreviewCard
          to="/case-study/tomatotrails"
          emoji="🌴"
          title="TomatoTrails"
          subtitle="Dual-Revenue Model: B2C Marketplace + B2B API-as-a-Product"
          tags="B2C Marketplace • B2B SaaS • API-first • 0→1"
          quickStats="250+ Products | 5 B2B Prospects | Launched | 0→1"
          highlights={[
            "End-to-end ownership: 100-page PRD, 4 personas, 15+ design iterations, 4-month build",
            "API-first architecture: single supply layer serving B2C consumers and B2B white-label clients",
            "Pre-launch B2B GTM: 100+ companies cold-outreached → 5 warm API integration prospects",
            "Supply operations: personally curated and verified 250+ products across destinations",
          ]}
          featured
          delay={160}
        />
      </div>
    </section>

    <section className="container py-12">
      <ScrollReveal>
        <h2 className="font-heading text-xl md:text-2xl font-semibold tracking-tight mb-6 text-muted-foreground">
          Other Initiatives
        </h2>
      </ScrollReveal>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <PreviewCard
          to="/case-study/support-automation"
          emoji="💬"
          title="Support Automation"
          subtitle="WhatsApp API: Eliminated Manual Support Overhead"
          quickStats="₹30K/mo Saved | 70% Self-Service | <2 Min Response"
          highlights={[
            "6 months in ops before building — automation designed from lived experience, not assumptions",
            "Replaced 10 daily WhatsApp groups with structured Emovur chatbot flows",
            "Freed 1 full-time headcount — reinvested ₹30K/month into product development",
          ]}
          delay={80}
          buttonLabel="Read More"
        />
        <PreviewCard
          to="/case-study/quote-builder"
          emoji="📋"
          title="Quote Builder Tool"
          subtitle="Prototype → Shipped: 20 min → 5 min, Zero Errors"
          quickStats="2 Weeks to Prototype | 40+ Monthly Users | Shipped"
          highlights={[
            "Identified sales bottleneck: 20-min error-prone manual quote process",
            "Prototyped in 2 weeks, validated with sales team, shipped externally in 8 weeks total",
            "Sales rep capacity: 25 → 30 agents per person; freed ~3 hours/day per rep",
          ]}
          delay={160}
          buttonLabel="Read More"
        />
      </div>
    </section>

    <MarketResearch />
    <AboutSection />
    <SkillsSection />
    <Footer />
  </main>
);

export default Index;
