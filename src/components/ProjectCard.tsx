import { useRef, useEffect, ReactNode, useCallback } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface ProjectCardProps {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  tags?: string;
  quickStats: string;
  children: ReactNode;
  featured?: boolean;
  delay?: number;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

const ProjectCard = ({
  id,
  emoji,
  title,
  subtitle,
  tags,
  quickStats,
  children,
  featured = false,
  delay = 0,
  isOpen,
  onToggle,
}: ProjectCardProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = React.useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [isOpen]);

  // Auto-scroll card header into view when opening
  useEffect(() => {
    if (isOpen && cardRef.current) {
      setTimeout(() => {
        cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }, [isOpen]);

  const handleToggle = useCallback(() => {
    onToggle(id);
  }, [id, onToggle]);

  return (
    <ScrollReveal delay={delay}>
      <div
        ref={cardRef}
        className={`rounded-2xl border border-border bg-card transition-shadow duration-300 hover:shadow-lg hover:shadow-foreground/5 scroll-mt-6 ${
          featured ? "p-6 md:p-8" : "p-5 md:p-6"
        }`}
      >
        {/* Header — clickable */}
        <div
          className="cursor-pointer select-none"
          onClick={handleToggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && handleToggle()}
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
          <p className="text-sm font-medium text-foreground mt-3 font-body tabular-nums">
            {quickStats}
          </p>

          {/* Expand indicator */}
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-red transition-colors duration-200 font-body">
            {isOpen ? (
              <>Collapse <ChevronUp size={16} /></>
            ) : (
              <>{featured ? "Read Full Case Study" : "Expand"} <ChevronDown size={16} /></>
            )}
          </span>
        </div>

        {/* Expandable content */}
        <div
          style={{ height: isOpen ? height : 0 }}
          className="overflow-hidden transition-[height] duration-[400ms] ease-out"
        >
          <div ref={contentRef} className="pt-6 border-t border-border mt-4">
            <div className="prose-portfolio font-body text-sm md:text-base leading-relaxed text-foreground/85 space-y-6">
              {children}
            </div>
            {/* Bottom collapse button */}
            <button
              onClick={handleToggle}
              className="mt-8 mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent-red transition-colors duration-200 hover:text-accent-red/80 active:scale-[0.97] font-body"
            >
              Collapse <ChevronUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
};

import React from "react";
export default ProjectCard;

/* Sub-components for structured content */
export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h4 className="font-heading text-lg font-semibold text-foreground tracking-tight mt-2">
    {children}
  </h4>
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
        <span className="text-accent-red mt-0.5 shrink-0">•</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const Metric = ({ label, value }: { label: string; value: string }) => (
  <span className="font-medium text-foreground">{label}: {value}</span>
);

export const Indent = ({ children }: { children: ReactNode }) => (
  <div className="ml-4 text-muted-foreground text-sm">{children}</div>
);
