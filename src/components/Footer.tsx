import { useState } from "react";
import ContactModal from "./ContactModal";

const Footer = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <footer className="container py-12 border-t border-border">
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-warm-surface text-foreground text-sm font-medium transition-all duration-200 hover:bg-primary hover:text-primary-foreground active:scale-95 font-body"
          >
            Open to opportunities
          </button>
<p className="text-xs text-muted-foreground font-body">
            Built with React + Vite. Deployed on Vercel.
          </p>
        </div>
      </footer>
      <ContactModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default Footer;
