import { Award } from "lucide-react";
import { certifications } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container-shell">
        <SectionHeading label="Certifications" title="Courses I've certified in" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((title, i) => (
            <li key={title}>
              <Reveal delay={i * 0.06} className="h-full">
                <SpotlightCard className="h-full p-6">
                  <Award size={22} className="text-cyan" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-base font-semibold leading-snug text-ink">{title}</h3>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
