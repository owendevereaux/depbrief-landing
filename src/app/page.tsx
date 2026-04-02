"use client";

import { type FormEvent, useState } from "react";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <BeforeAfter />
      <HowItWorks />
      <Modes />
      <Pricing />
      <WaitlistSection />
      <Footer />
    </>
  );
}

/* ─── Nav ─── */
function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-card-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="font-mono text-sm font-bold tracking-tight text-foreground">
          dep<span className="text-accent">brief</span>
        </span>
        <div className="hidden gap-8 text-sm text-muted sm:flex">
          <a href="#how-it-works" className="hover:text-foreground transition-colors">How it works</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
        </div>
        <a
          href="#waitlist"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-[#0a0a0f] transition-opacity hover:opacity-90"
        >
          Join waitlist
        </a>
      </div>
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="flex flex-col items-center justify-center px-6 pt-40 pb-28 text-center">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-xs font-medium text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
        Private beta — limited access
      </div>

      <h1 className="max-w-3xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
        Know what you&rsquo;re merging.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
        DepBrief is personalized dependency intelligence. Instead of{" "}
        <span className="text-foreground font-mono text-sm bg-card-bg border border-card-border rounded px-1.5 py-0.5">
          Bump lodash 4.17.20 → 4.17.21
        </span>
        , you get: which CVEs hit your call sites, what functions changed, and
        exactly which lines in <em className="not-italic text-foreground">your</em> code are affected.
      </p>

      <WaitlistForm className="mt-10 w-full max-w-md" />

      <p className="mt-4 text-xs text-muted">
        Free for 3 repos. No credit card required.
      </p>
    </section>
  );
}

/* ─── Before / After ─── */
function BeforeAfter() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-accent">
          The difference
        </p>
        <h2 className="mb-4 text-center text-3xl font-bold sm:text-4xl">
          Your dependency PRs, before and after.
        </h2>
        <p className="mx-auto mb-14 max-w-2xl text-center text-muted">
          This is what makes DepBrief worth using. Same update. Completely
          different signal.
        </p>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Before */}
          <div className="flex flex-col rounded-2xl border border-card-border bg-card-bg overflow-hidden">
            <div className="flex items-center gap-2 border-b border-card-border bg-[#0d0d14] px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs font-medium text-muted">
                Before — Dependabot PR
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              {/* PR header */}
              <div className="mb-5 flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 rounded-full bg-[#1a7f37]/20 p-1.5">
                  <svg className="h-4 w-4 text-[#3fb950]" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354Z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    Bump lodash from 4.17.20 to 4.17.21
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    dependabot[bot] opened this pull request
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-card-border bg-[#0a0a0f] p-4 font-mono text-xs leading-relaxed text-muted">
                <p className="text-[#3fb950] mb-2">## Changelog</p>
                <p>Bumps [lodash](https://github.com/lodash/lodash) from</p>
                <p>4.17.20 to 4.17.21.</p>
                <p className="mt-3 text-[#3fb950]">## Commits</p>
                <p className="mt-1">• <span className="text-[#79c0ff]">bump to 4.17.21</span></p>
              </div>

              <div className="mt-5 flex gap-2">
                <span className="rounded-full bg-[#1a7f37]/20 px-2.5 py-0.5 text-xs font-medium text-[#3fb950]">
                  dependencies
                </span>
              </div>

              <div className="mt-auto pt-6">
                <div className="flex items-center gap-2 text-muted">
                  <svg className="h-4 w-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs">
                    Are you vulnerable? Does this matter to you? <em>No idea.</em>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* After */}
          <div className="flex flex-col rounded-2xl border border-accent/30 bg-card-bg overflow-hidden shadow-[0_0_40px_-12px_rgba(6,214,160,0.15)]">
            <div className="flex items-center gap-2 border-b border-accent/20 bg-accent/5 px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs font-medium text-accent">
                After — DepBrief PR
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              {/* PR header */}
              <div className="mb-5 flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 rounded-full bg-accent/10 p-1.5">
                  <svg className="h-4 w-4 text-accent" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354Z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    chore(deps): bump lodash 4.17.20 → 4.17.21 — you were vulnerable
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    depbrief[bot] opened this pull request
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-card-border bg-[#0a0a0f] p-4 font-mono text-xs leading-relaxed space-y-3">
                <div>
                  <p className="text-accent font-semibold">## CVE-2021-23337 — Command Injection via _.template()</p>
                  <p className="text-red-400 mt-1">⚠ <span className="text-foreground">You are affected.</span></p>
                  <p className="text-muted mt-1">
                    <span className="text-[#79c0ff]">_.set()</span> is called at:
                  </p>
                  <p className="text-yellow-300/80">  → src/api/users.ts:47</p>
                  <p className="text-yellow-300/80">  → src/utils/config.ts:12</p>
                  <p className="text-[#3fb950] mt-2">✓ Verified by static analysis</p>
                </div>
                <div className="border-t border-card-border pt-3">
                  <p className="text-accent font-semibold">## What changed</p>
                  <p className="text-muted mt-1">Patch adds input validation in <span className="text-[#79c0ff]">_.template()</span>.</p>
                  <p className="text-muted">No API changes. Safe to merge.</p>
                </div>
                <div className="border-t border-card-border pt-3">
                  <p className="text-accent font-semibold">## Impact on your code</p>
                  <p className="text-muted mt-1">3 files import lodash. All call sites reviewed.</p>
                  <p className="text-muted">No refactoring needed. Auto-verified. ✓</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-red-500/15 px-2.5 py-0.5 text-xs font-medium text-red-400">
                  CVE-2021-23337
                </span>
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                  verified
                </span>
                <span className="rounded-full bg-[#1a7f37]/20 px-2.5 py-0.5 text-xs font-medium text-[#3fb950]">
                  safe to merge
                </span>
              </div>

              <div className="mt-auto pt-6">
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs text-muted">
                    Exactly what you need to make a confident merge decision.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── How it works ─── */
function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Install the GitHub App",
      description:
        "One click. No config files, no CLI setup, no YAML. Authorize DepBrief on your repos and you're done.",
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      ),
    },
    {
      num: "02",
      title: "DepBrief scans your repo",
      description:
        "We build your import graph, locate every call site for each dependency, and cross-reference upstream changelogs, CVE databases, and breaking change signals.",
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
      ),
    },
    {
      num: "03",
      title: "Get a PR that explains itself",
      description:
        "You receive a pull request with a structured analysis: what changed, which of YOUR call sites are affected, whether you were vulnerable, and whether it's safe to merge.",
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-accent">
          Simple by design
        </p>
        <h2 className="mb-14 text-center text-3xl font-bold sm:text-4xl">
          How it works
        </h2>

        <div className="relative grid gap-8 sm:grid-cols-3">
          {/* Connector line */}
          <div className="absolute top-8 left-0 right-0 hidden h-px sm:block" style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(6,214,160,0.2) 20%, rgba(6,214,160,0.2) 80%, transparent 100%)",
          }} />

          {steps.map((s) => (
            <div key={s.num} className="relative flex flex-col items-center text-center">
              <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/20 bg-card-bg text-accent shadow-[0_0_20px_-8px_rgba(6,214,160,0.3)]">
                {s.icon}
              </div>
              <p className="mb-1 font-mono text-xs text-accent/50">{s.num}</p>
              <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Modes ─── */
function Modes() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-accent">
          Two modes
        </p>
        <h2 className="mb-4 text-center text-3xl font-bold sm:text-4xl">
          Analysis only, or full autopilot.
        </h2>
        <p className="mx-auto mb-14 max-w-xl text-center text-muted">
          Start with visibility. Upgrade to migration.
        </p>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Mode 1 */}
          <div className="rounded-2xl border border-card-border bg-card-bg p-8">
            <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted">
              Mode 1
            </div>
            <h3 className="mb-1 text-2xl font-bold">Analysis + Bump</h3>
            <p className="mb-1 text-sm font-medium text-accent">Free</p>

            <p className="mt-4 mb-6 text-sm leading-relaxed text-muted">
              DepBrief opens the version bump PR with a full analysis attached.
              You get the CVE report, your affected call sites, and a clear
              merge recommendation. You still click merge — but now you know
              exactly why it&rsquo;s safe.
            </p>

            <ul className="space-y-3 text-sm">
              {[
                "Full call-site analysis for every dependency",
                "CVE impact assessment for YOUR code",
                "Merge confidence score",
                "Works alongside Dependabot or Renovate",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-muted">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Mode 2 */}
          <div className="relative rounded-2xl border border-accent/30 bg-card-bg p-8 shadow-[0_0_50px_-15px_rgba(6,214,160,0.2)]">
            <div className="absolute top-4 right-4 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              Most popular
            </div>
            <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-accent">
              Mode 2
            </div>
            <h3 className="mb-1 text-2xl font-bold">Full Migration PRs</h3>
            <p className="mb-1 text-sm font-medium text-accent">Pro / Team</p>

            <p className="mt-4 mb-6 text-sm leading-relaxed text-muted">
              DepBrief doesn&rsquo;t just analyze — it <em className="not-italic text-foreground">fixes</em>. When a
              dependency has breaking API changes, DepBrief writes the migration
              code in your repo, updates the call sites, and opens a PR with the
              full change. Not just a changelog. A working diff.
            </p>

            <ul className="space-y-3 text-sm">
              {[
                "Auto-generates code migration for breaking changes",
                "Updates call sites across your entire codebase",
                "Tests added where call signatures changed",
                "PR description explains every change and why",
                "Org dashboard for team-wide dep health",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-muted">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing ─── */
function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "For individuals who want to understand their dependencies.",
      features: [
        "3 repositories",
        "Full call-site analysis",
        "CVE impact reports",
        "Merge confidence scores",
        "Mode 1 (Analysis + Bump)",
      ],
      cta: "Start free",
      href: "#waitlist",
      highlight: false,
    },
    {
      name: "Pro",
      price: "$14",
      period: "/ month",
      description:
        "For developers who want their dependency updates handled, not just explained.",
      features: [
        "Unlimited repositories",
        "Everything in Free",
        "Mode 2 (Full Migration PRs)",
        "Auto-generated migration code",
        "Priority analysis queue",
      ],
      cta: "Join waitlist",
      href: "#waitlist",
      highlight: true,
    },
    {
      name: "Team",
      price: "$19",
      period: "/ user / month",
      description:
        "For engineering teams who need org-wide dependency health visibility.",
      features: [
        "Everything in Pro",
        "Org-wide dashboard",
        "Cross-repo dependency tracking",
        "Slack / PagerDuty alerts",
        "SLA + priority support",
      ],
      cta: "Join waitlist",
      href: "#waitlist",
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-accent">
          Pricing
        </p>
        <h2 className="mb-4 text-center text-3xl font-bold sm:text-4xl">
          Simple, transparent pricing.
        </h2>
        <p className="mx-auto mb-14 max-w-xl text-center text-muted">
          Start free. Upgrade when you&rsquo;re ready to stop reading PRs and
          start merging them.
        </p>

        <div className="grid gap-6 sm:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-8 ${
                plan.highlight
                  ? "border-accent/40 bg-card-bg shadow-[0_0_50px_-15px_rgba(6,214,160,0.2)]"
                  : "border-card-border bg-card-bg"
              }`}
            >
              {plan.highlight && (
                <div className="mb-4 self-start rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  Recommended
                </div>
              )}

              <p className="text-sm font-semibold text-muted">{plan.name}</p>
              <div className="mt-2 flex items-end gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="mb-1 text-sm text-muted">{plan.period}</span>
              </div>

              <p className="mt-4 mb-6 text-sm leading-relaxed text-muted">
                {plan.description}
              </p>

              <ul className="mb-8 flex-1 space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-muted">
                    <svg
                      className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={plan.href}
                className={`block rounded-lg px-6 py-3 text-center text-sm font-semibold transition-opacity hover:opacity-90 ${
                  plan.highlight
                    ? "bg-accent text-[#0a0a0f]"
                    : "border border-card-border bg-transparent text-foreground hover:border-accent/40"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Waitlist Section ─── */
function WaitlistSection() {
  return (
    <section id="waitlist" className="px-6 py-24">
      <div className="mx-auto max-w-xl rounded-2xl border border-accent/20 bg-card-bg p-10 text-center shadow-[0_0_60px_-20px_rgba(6,214,160,0.15)]">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
          <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
          </svg>
        </div>

        <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
          Get early access
        </h2>
        <p className="mb-8 text-muted">
          DepBrief is in private beta. Join the waitlist and we&rsquo;ll reach
          out when it&rsquo;s your turn. Free tier available at launch.
        </p>

        <WaitlistForm />

        <p className="mt-4 text-xs text-muted">
          No spam. No marketing drip. Just an email when you&rsquo;re in.
        </p>
      </div>
    </section>
  );
}

/* ─── Shared Waitlist Form ─── */
function WaitlistForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setState("done");
        setEmail("");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className={`flex items-center justify-center gap-2 rounded-lg border border-accent/20 bg-accent/5 px-6 py-4 text-sm text-accent ${className ?? ""}`}>
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
        </svg>
        You&rsquo;re on the list. We&rsquo;ll be in touch.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-3 sm:flex-row ${className ?? ""}`}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        placeholder="you@company.com"
        className="flex-1 rounded-lg border border-card-border bg-[#0a0a0f] px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
      />
      <button
        type="submit"
        disabled={state === "loading"}
        className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-[#0a0a0f] transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {state === "loading" ? "Joining…" : "Join the waitlist"}
      </button>
      {state === "error" && (
        <p className="w-full text-xs text-red-400 sm:col-span-2">
          Something went wrong. Try again.
        </p>
      )}
    </form>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-card-border px-6 py-8 text-center text-sm text-muted">
      <span className="font-mono text-foreground">dep<span className="text-accent">brief</span></span>
      {" — "}
      Built with care.{" "}
      <span className="text-xs">
        &copy; {new Date().getFullYear()}
      </span>
    </footer>
  );
}
