import { skillGroups } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

const marks: Record<string, string> = {
  Python: "Py",
  C: "C",
  "C++": "C++",
  Java: "Jv",
  "Machine Learning": "ML",
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-shell">
        <SectionHeading label="Technical skills" title="What I work with" />
        <div className="mt-12 space-y-10">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-4 border-t border-border pt-6 md:grid-cols-[200px_1fr]">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-ink-muted">{group.title}</h3>
              <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {group.skills.map((skill, i) => (
                  <li key={skill} className={group.skills.length === 1 ? "col-span-2" : ""}>
                    <Reveal delay={i * 0.06} className="h-full">
                      <SpotlightCard className="h-full p-5">
                        <span aria-hidden="true" className="gradient-text font-display text-3xl font-bold">
                          {marks[skill]}
                        </span>
                        <p className="mt-3 font-mono text-sm text-ink">{skill}</p>
                      </SpotlightCard>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
