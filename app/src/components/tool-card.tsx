import { Tool } from "@/data/tools";
import Link from "next/link";

type Props = {
  tool: Tool;
};

const stageLabel: Record<Tool["stage"], string> = {
  discover: "Discover",
  create: "Create",
  launch: "Launch",
  scale: "Scale",
};

export function ToolCard({ tool }: Props) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white/90 p-6 shadow-sm shadow-zinc-100 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-100/60 dark:border-zinc-800 dark:bg-zinc-950/80 dark:shadow-none">
      <header className="mb-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-400">
            {stageLabel[tool.stage]}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-zinc-900 dark:text-white">
            {tool.name}
          </h3>
          <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-300">
            {tool.tagline}
          </p>
        </div>
        <span className="rounded-full border border-emerald-500/40 px-3 py-1 text-xs font-medium text-emerald-600 dark:border-emerald-400/40 dark:text-emerald-300">
          {tool.category}
        </span>
      </header>

      <p className="mb-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        {tool.description}
      </p>

      <ul className="mb-5 flex flex-col gap-2">
        {tool.strengths.map((strength) => (
          <li
            key={strength}
            className="flex items-start gap-2 text-sm text-zinc-700 transition-colors dark:text-zinc-300"
          >
            <span className="mt-1 inline-block h-2 w-2 flex-none rounded-full bg-emerald-500" />
            {strength}
          </li>
        ))}
      </ul>

      <footer className="flex flex-wrap items-center justify-between gap-3 text-sm text-zinc-700 dark:text-zinc-300">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
          {tool.pricing}
        </span>
        <Link
          href={tool.website}
          className="inline-flex items-center gap-2 font-medium text-emerald-700 transition hover:text-emerald-500 dark:text-emerald-300 dark:hover:text-emerald-200"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore tool
          <span aria-hidden className="text-base">↗</span>
        </Link>
      </footer>
    </article>
  );
}
