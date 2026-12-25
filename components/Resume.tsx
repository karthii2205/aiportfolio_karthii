import { Download, Eye } from "lucide-react";
import { profile } from "@/lib/data";
import Reveal from "./Reveal";

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container-shell">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl p-8 shadow-card md:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-aurora-gradient" />
            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="section-label mb-3">Resume</p>
                <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Get the one-page version</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                  Education, skills, projects and certifications in a single PDF.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={profile.resumeUrl} download className="btn-primary">
                  <Download size={16} aria-hidden="true" /> Download Resume
                </a>
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <Eye size={16} aria-hidden="true" /> View PDF
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
