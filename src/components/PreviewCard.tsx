import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";

interface PreviewCardProps {
  to: string;
  emoji: string;
  title: string;
  subtitle: string;
  tags?: string;
  quickStats: string;
  highlights: string[];
  featured?: boolean;
  delay?: number;
  buttonLabel?: string;
}

const PreviewCard = ({
  to,
  emoji,
  title,
  subtitle,
  tags,
  quickStats,
  highlights,
  featured = false,
  delay = 0,
  buttonLabel = "Read Full Case Study",
}: PreviewCardProps) => (
  <ScrollReveal delay={delay} className="h-full">
    <div
      className={`group rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-xl hover:shadow-foreground/5 hover:border-accent/30 flex flex-col h-full ${
        featured ? "p-6 md:p-8" : "p-5 md:p-6"
      }`}
    >
      <h3
        className={`font-heading font-semibold tracking-tight text-foreground ${
          featured ? "text-xl md:text-2xl" : "text-lg md:text-xl"
        }`}
      >
        {emoji} {title}
      </h3>
      <p className="text-muted-foreground mt-1 text-pretty font-body text-sm md:text-base">
        {subtitle}
      </p>
      {tags && (
        <p className="text-xs text-subtle mt-2 tracking-wide font-body">{tags}</p>
      )}
      <p className="text-sm font-semibold text-foreground mt-3 font-body tabular-nums">
        {quickStats}
      </p>

      <ul className="mt-4 space-y-1.5 flex-1">
        {highlights.map((h, i) => (
          <li key={i} className="flex gap-2 text-sm font-body text-foreground/80">
            <span className="text-accent shrink-0 mt-0.5">•</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <Link
        to={to}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors duration-200 hover:text-accent/80 font-body group/btn"
      >
        {buttonLabel}
        <ArrowRight size={16} className="transition-transform duration-200 group-hover/btn:translate-x-1" />
      </Link>
    </div>
  </ScrollReveal>
);

export default PreviewCard;
