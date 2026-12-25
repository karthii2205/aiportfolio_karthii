import { Brain, Layers, Sparkles } from "lucide-react";
import { interests } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

const icons = { sparkles: Sparkles, layers: Layers, brain: Brain } as const;

export default function Interests() {
  return (
    <section id="interests" className="section">
      <div className="container-shell">
        <SectionHeading label="Areas of interest" title="Where my curiosity goes" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {interests.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <SpotlightCard className="h-full p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-violet-glow">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
