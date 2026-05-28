import { Linkedin, Mail, Phone } from "lucide-react";

const Footer = () => (
  <footer className="container py-12 border-t border-border">
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-5">
        <a
          href="https://www.linkedin.com/in/mansi--gupta"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full text-muted-foreground transition-colors duration-200 hover:text-primary active:scale-95"
          aria-label="LinkedIn"
        >
          <Linkedin size={18} />
        </a>
        <a
          href="mailto:mansig317@gmail.com"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full text-muted-foreground transition-colors duration-200 hover:text-primary active:scale-95"
          aria-label="Email"
        >
          <Mail size={18} />
        </a>
        <a
          href="tel:+918920341387"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full text-muted-foreground transition-colors duration-200 hover:text-primary active:scale-95"
          aria-label="Phone"
        >
          <Phone size={18} />
        </a>
      </div>
      <p className="text-xs text-muted-foreground font-body">
        Built with React + Vite. Deployed on Vercel.
      </p>
    </div>
  </footer>
);

export default Footer;
