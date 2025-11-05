import { growthPhases } from "@/data/tools";

type Phase = (typeof growthPhases)[number];

type Props = {
  phase: Phase;
};

export function PhaseCard({ phase }: Props) {
  return (
    <section className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-white via-white to-emerald-50/60 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md dark:border-zinc-800 dark:from-zinc-950 dark:via-zinc-950 dark:to-emerald-900/10">
      <p className="text-xs uppercase tracking-[0.28em] text-emerald-600 dark:text-emerald-300">
        {phase.title}
      </p>
      <h3 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-white">
        {phase.headline}
      </h3>

      <ul className="mt-4 flex flex-col gap-2 text-sm text-zinc-700 dark:text-zinc-300">
        {phase.highlights.map((highlight) => (
          <li key={highlight} className="flex items-start gap-2 leading-relaxed">
            <span className="mt-1 inline-block h-2 w-2 flex-none rounded-full bg-emerald-500" />
            {highlight}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {phase.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-emerald-500/40 px-3 py-1 text-xs font-medium text-emerald-600 dark:border-emerald-400/40 dark:text-emerald-200"
          >
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}
