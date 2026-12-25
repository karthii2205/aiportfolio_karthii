import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container-shell flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <nav aria-label="Footer" className="flex items-center gap-2 text-ink-muted">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-link">
            <Github size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-link">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="icon-link">
            <Mail size={18} />
          </a>
          <a href="#top" className="ml-3 inline-flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-ink">
            Back to top <ArrowUp size={13} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
