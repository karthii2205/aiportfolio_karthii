import { education } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-shell">
        <SectionHeading label="Education" title="Academic background" />
        <ol className="relative mt-12 space-y-6 border-l border-border pl-8">
          {education.map((item, i) => (
            <li key={item.degree} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-8 h-2.5 w-2.5 rounded-full bg-signal-gradient shadow-glow"
              />
              <Reveal delay={i * 0.08}>
                <SpotlightCard className="p-6 md:p-7">
                  <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-6">
                    <h3 className="font-display text-lg font-semibold text-ink">{item.degree}</h3>
                    <span className="shrink-0 font-mono text-xs text-ink-muted">{item.period}</span>
                  </div>
                  <p className="mt-2 text-sm text-ink-muted">{item.institution}</p>
                  <p className="mt-3 inline-block rounded-full border border-violet-glow/40 px-3 py-1 font-mono text-xs text-violet-glow">
                    {item.score}
                  </p>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
