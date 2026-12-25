import { about } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-shell">
        <Reveal>
          <h2 className="section-label mb-6">About me</h2>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal delay={0.05}>
            <p className="text-balance font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
              {about.headline}
            </p>
            {about.paragraphs.map((p) => (
              <p key={p} className="mt-5 max-w-2xl leading-relaxed text-ink-muted">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="glass rounded-2xl p-6 shadow-card">
              {about.facts.map((f) => (
                <div key={f.label} className="border-b border-border py-3.5 first:pt-0 last:border-0 last:pb-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-faint">{f.label}</dt>
                  <dd className="mt-1 text-sm text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
