import { languages, softSkills } from "@/lib/data";
import Reveal from "./Reveal";

function Group({ id, label, title, items }: { id: string; label: string; title: string; items: string[] }) {
  return (
    <div id={id}>
      <p className="section-label mb-4">{label}</p>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h2>
      <ul className="mt-7 flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-border bg-elevated/50 px-3.5 py-2 font-mono text-sm text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-glow/60 hover:shadow-glow"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Strengths() {
  return (
    <section className="section">
      <div className="container-shell grid gap-14 md:grid-cols-[1.4fr_0.6fr]">
        <Reveal>
          <Group id="soft-skills" label="Soft skills" title="How I work" items={softSkills} />
        </Reveal>
        <Reveal delay={0.1}>
          <Group id="languages" label="Languages" title="I speak" items={languages} />
        </Reveal>
      </div>
    </section>
  );
}
