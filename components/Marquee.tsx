import { interests, skillGroups } from "@/lib/data";

export default function Marquee() {
  const items = [
    ...skillGroups.flatMap((g) => g.skills),
    ...interests.map((i) => i.title).filter((t) => t !== "Machine Learning"),
  ];
  // Two identical halves (each repeated so it is wider than large screens) give a seamless loop.
  const half = [...items, ...items];
  const row = [...half, ...half];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden py-6"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
      }}
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="mr-10 whitespace-nowrap font-mono text-sm uppercase tracking-[0.15em] text-ink-faint"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
