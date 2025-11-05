import { PhaseCard } from "@/components/phase-card";
import { ToolCard } from "@/components/tool-card";
import { growthPhases, quickWins, toolCategories, tools } from "@/data/tools";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-zinc-50 via-white to-emerald-100/40 pb-24 text-zinc-900 dark:from-zinc-950 dark:via-zinc-950 dark:to-emerald-950/20 dark:text-zinc-100">
      <div className="absolute inset-0 -z-10 blur-3xl">
        <div className="pointer-events-none absolute -top-32 left-12 h-80 w-80 rounded-full bg-emerald-300/30 opacity-70 mix-blend-multiply dark:bg-emerald-500/20" />
        <div className="pointer-events-none absolute bottom-0 right-20 h-96 w-96 rounded-full bg-teal-200/30 opacity-60 mix-blend-multiply dark:bg-teal-500/20" />
      </div>
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-24 sm:px-10 lg:px-16">
        <section className="relative overflow-hidden rounded-[32px] border border-emerald-100/70 bg-white/80 p-10 shadow-xl shadow-emerald-200/60 backdrop-blur-lg dark:border-emerald-900/40 dark:bg-zinc-950/70 dark:shadow-none sm:p-16">
          <div className="absolute inset-y-4 right-4 hidden w-64 rotate-3 rounded-3xl border border-emerald-200/60 bg-gradient-to-br from-emerald-100/60 via-transparent to-transparent p-6 backdrop-blur-lg dark:border-emerald-500/20 dark:from-emerald-500/10 sm:block">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">
              North Star
            </p>
            <p className="mt-4 text-sm leading-relaxed text-emerald-900 dark:text-emerald-200">
              Build a future-proof label that scouts smarter, releases faster, and deepens fan loyalty with AI copilots for every role.
            </p>
          </div>
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-emerald-300/40 bg-emerald-50/80 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              AI Label Toolkit 2025
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
              Launch and scale your music label with an AI-native operating stack.
            </h1>
            <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
              We curated the most effective AI copilots, workflows, and launch playbooks to move from scouting to sustainable revenue. Use this toolkit to design your label thesis, ship releases, and grow superfans with a fraction of the overhead.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#stack"
                className="inline-flex items-center gap-3 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-300/50 transition hover:-translate-y-0.5 hover:bg-emerald-500"
              >
                Explore the AI stack
                <span aria-hidden className="text-lg">→</span>
              </Link>
              <Link
                href="#blueprint"
                className="inline-flex items-center gap-3 rounded-full border border-emerald-500/60 px-6 py-3 text-sm font-semibold text-emerald-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-500 dark:border-emerald-500/40 dark:text-emerald-200"
              >
                Download launch blueprint
                <span aria-hidden className="text-lg">↘</span>
              </Link>
            </div>
          </div>
        </section>

        <section id="stack" className="space-y-12">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">
              Label Foundations
            </p>
            <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white">
              Design your AI-first operating stack.
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              Anchor your strategy around five core capabilities. Mix and match the featured tools to build a label that moves with startup velocity while maintaining creative excellence.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {toolCategories.map((category) => (
              <div
                key={category.name}
                className="flex flex-col rounded-3xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm shadow-emerald-100/40 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-200/50 dark:border-zinc-800 dark:bg-zinc-950/70"
              >
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  {category.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {category.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-12">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">
              Curated Arsenal
            </p>
            <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white">
              AI tools powering modern music labels.
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              Each platform below solves a mission-critical workflow. Combine them into a modular stack or start with the stages that best match your current focus.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {tools.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </div>
        </section>

        <section id="blueprint" className="grid gap-8 lg:grid-cols-[1.4fr,1fr]">
          <div className="space-y-6 rounded-3xl border border-emerald-200/70 bg-white/70 p-8 shadow-md shadow-emerald-200/50 dark:border-emerald-900/40 dark:bg-zinc-950/70 dark:shadow-none">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">
              Label Blueprint
            </p>
            <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white">
              Orchestrate momentum with phase-aligned workflows.
            </h2>
            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              Align your team around three momentum loops. Each phase bundles the best automations, AI copilots, and meeting cadences to keep the label shipping without chaos.
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              {quickWins.map((win) => (
                <div
                  key={win.title}
                  className="rounded-2xl border border-emerald-200/60 bg-emerald-50/70 p-5 text-sm leading-relaxed text-emerald-900 shadow-sm dark:border-emerald-500/30 dark:bg-emerald-900/20 dark:text-emerald-100"
                >
                  <p className="font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-200">
                    {win.title}
                  </p>
                  <p className="mt-2 text-emerald-800 dark:text-emerald-100">
                    {win.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {growthPhases.map((phase) => (
              <PhaseCard key={phase.title} phase={phase} />
            ))}
          </div>
        </section>

        <section className="grid gap-10 rounded-[32px] border border-emerald-200/70 bg-white/80 p-10 shadow-xl shadow-emerald-200/50 backdrop-blur-lg dark:border-emerald-900/40 dark:bg-zinc-950/70 dark:shadow-none lg:grid-cols-[1.2fr,1fr]">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">
              Launch Checklist
            </p>
            <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white">
              6-week sprint to operationalize your AI label.
            </h2>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              <li>
                Week 1: Define sonic thesis, brand archetype, and success metrics. Configure dashboards in LabelOps Command.
              </li>
              <li>
                Week 2: Spin up scouting automations in ChartScout AI and set daily A&R standups.
              </li>
              <li>
                Week 3: Prototype three writing rooms inside LumaLab Sessions with roster pilots.
              </li>
              <li>
                Week 4: Build release playbooks in Launchpad Autopilot and pre-fill marketing assets.
              </li>
              <li>
                Week 5: Onboard artists to RoyaltyFlow OS and launch transparency dashboards.
              </li>
              <li>
                Week 6: Activate superfans through FandomOS campaigns and layer SignalStack CRM automations.
              </li>
            </ol>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-emerald-200/60 bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-500 p-8 text-white shadow-lg shadow-emerald-400/60">
            <div>
              <h3 className="text-xl font-semibold">Operator toolkit download</h3>
              <p className="mt-3 text-sm text-emerald-50/90">
                Get the editable Notion dashboard template, investor memo outline, and AI workflow SOPs to stand up your label in days.
              </p>
            </div>
            <Link
              href="https://mailchi.mp/labelblueprint/ai-label-toolkit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-white/95 px-6 py-3 text-sm font-semibold text-emerald-700 shadow-emerald-700/50 transition hover:bg-white"
            >
              Access the toolkit ↗
            </Link>
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-100">
              1200+ operators are already building with it
            </p>
          </div>
        </section>

        <section className="space-y-8 rounded-[32px] border border-zinc-200/80 bg-white/70 p-10 shadow-lg shadow-emerald-200/40 dark:border-zinc-800 dark:bg-zinc-950/70 dark:shadow-none">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-white">
              Operator questions, answered.
            </h2>
          </div>
          <dl className="space-y-6 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-white">
                How do I choose the right mix of tools?
              </dt>
              <dd className="mt-2">
                Start with your biggest bottleneck. Pilot one tool per phase, measure the lift, and stack additional automations once the workflow sticks. Most of these platforms offer monthly credits to experiment quickly.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-white">
                Can I integrate these tools with my existing stack?
              </dt>
              <dd className="mt-2">
                Yes—each recommended platform exposes APIs or native integrations so you can sync data to Airtable, Notion, Slack, HubSpot, and analytics warehouses without heavy engineering.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-white">
                How do I upskill my team to adopt AI workflows?
              </dt>
              <dd className="mt-2">
                Pair every tool rollout with a 1-hour enablement session, SOP templates, and success metrics. Make wins visible via weekly dashboards to reinforce adoption.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-white">
                What about data privacy with unreleased music?
              </dt>
              <dd className="mt-2">
                Prioritize vendors offering on-prem or EU-hosted options, NDAs, and customizable data retention policies. For creative tooling, generate stems offline and upload only normalized metadata where possible.
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </div>
  );
}
