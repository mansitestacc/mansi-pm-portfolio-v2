import { X, Mail, Linkedin, Phone } from "lucide-react";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const ContactModal = ({ open, onClose }: ContactModalProps) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-foreground/10 backdrop-blur-sm z-50 flex items-start justify-center px-4"
      onClick={onClose}
    >
      <div
        className="bg-card border border-border rounded-2xl p-8 shadow-xl shadow-foreground/5 max-w-sm w-full mt-[20vh] relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-warm-surface hover:bg-muted transition-colors"
          aria-label="Close"
        >
          <X size={15} />
        </button>

        {/* Header */}
        <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-body">
          Get in touch
        </p>
        <p className="text-sm text-muted-foreground font-body mt-1">
          Open to PM roles · B2B SaaS · Marketplaces · 0→1
        </p>

        <div className="border-t border-border my-6" />

        {/* Contact rows */}
        <div className="flex flex-col">
          <a
            href="mailto:mansig317@gmail.com"
            className="flex items-center gap-3 py-3 border-b border-border text-sm font-body text-foreground hover:text-accent transition-colors"
          >
            <Mail size={16} className="text-muted-foreground shrink-0" />
            mansig317@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/mansi--gupta"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 py-3 border-b border-border text-sm font-body text-foreground hover:text-accent transition-colors"
          >
            <Linkedin size={16} className="text-muted-foreground shrink-0" />
            linkedin.com/in/mansi--gupta
          </a>
          <a
            href="tel:+918920341387"
            className="flex items-center gap-3 py-3 border-b border-border text-sm font-body text-foreground hover:text-accent transition-colors"
          >
            <Phone size={16} className="text-muted-foreground shrink-0" />
            +91 89203 41387
          </a>
        </div>

        {/* TODO: Resume download button — add once PDF is ready */}
      </div>
    </div>
  );
};

export default ContactModal;
