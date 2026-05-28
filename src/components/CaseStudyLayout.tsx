import { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import Footer from "./Footer";

interface CaseStudyLayoutProps {
  emoji: string;
  title: string;
  subtitle: string;
  tags?: string;
  children: ReactNode;
}

const CaseStudyLayout = ({ emoji, title, subtitle, tags, children }: CaseStudyLayoutProps) => (
  <main className="min-h-screen">
    <div className="container max-w-3xl py-12 md:py-20">
      <a
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10 font-body"
      >
        <ArrowLeft size={16} />
        Back to Portfolio
      </a>

      <header className="mb-12">
        <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight mb-3">
          {emoji} {title}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground font-body text-pretty">{subtitle}</p>
        {tags && (
          <p className="text-xs text-subtle mt-3 tracking-wide font-body">{tags}</p>
        )}
      </header>

      <article className="prose-portfolio font-body text-sm md:text-base leading-relaxed text-foreground/85 space-y-8">
        {children}
      </article>

      <a
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors mt-16 font-body"
      >
        <ArrowLeft size={16} />
        Back to Portfolio
      </a>
    </div>
    <Footer />
  </main>
);

export default CaseStudyLayout;

export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="font-heading text-xl md:text-2xl font-semibold text-foreground tracking-tight !mt-10 !mb-4">
    {children}
  </h2>
);

export const SubSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <p className="font-body font-semibold text-foreground text-sm mb-2">{title}</p>
    {children}
  </div>
);

export const BulletList = ({ items }: { items: (string | ReactNode)[] }) => (
  <ul className="space-y-1.5 ml-0">
    {items.map((item, i) => (
      <li key={i} className="flex gap-2 text-sm">
        <span className="text-accent mt-0.5 shrink-0">•</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const MetricGrid = ({ items }: { items: { label: string; value: string }[] }) => (
  <div className="grid grid-cols-2 gap-3 text-sm">
    {items.map((m) => (
      <div key={m.label} className="rounded-lg bg-warm-surface p-3">
        <strong>{m.label}</strong><br />{m.value}
      </div>
    ))}
  </div>
);

export const Indent = ({ children }: { children: ReactNode }) => (
  <div className="ml-4 text-muted-foreground text-sm italic">{children}</div>
);
