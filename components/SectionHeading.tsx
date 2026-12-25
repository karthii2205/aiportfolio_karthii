import Reveal from "./Reveal";

export default function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <Reveal>
      <p className="section-label mb-4">{label}</p>
      <h2 className="max-w-xl text-balance font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
    </Reveal>
  );
}
