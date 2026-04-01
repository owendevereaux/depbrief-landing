export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Waitlist />
      <Footer />
    </>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <p className="mb-4 text-sm font-medium tracking-widest uppercase text-accent">
        Dependency updates, demystified
      </p>
      <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
        Know what you&rsquo;re merging.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted">
        DepBrief tells you exactly which files and functions in{" "}
        <span className="text-foreground font-medium">your</span> codebase are
        affected by a dependency update &mdash; not just generic release notes.
      </p>

      <form
        action="https://formspree.io/f/placeholder"
        method="POST"
        className="mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row"
      >
        <input
          type="email"
          name="email"
          required
          placeholder="you@company.com"
          className="flex-1 rounded-lg border border-card-border bg-card-bg px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
        />
        <button
          type="submit"
          className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-[#0a0a0f] transition-opacity hover:opacity-90"
        >
          Join the waitlist
        </button>
      </form>
    </section>
  );
}

/* ─── Features ─── */
const features = [
  {
    title: "Your codebase, not theirs",
    description:
      "See exactly which files and lines in your project import the changed dependency — not a generic changelog.",
  },
  {
    title: "CVE visibility",
    description:
      "Find out if YOU were actually vulnerable to a CVE, based on which functions you call — not just that a CVE exists.",
  },
  {
    title: "Verified facts only",
    description:
      "Every file path, line number, and version is re-checked against your repo before the PR is opened. No hallucinations.",
  },
  {
    title: "Smarter than Dependabot",
    description:
      "Opens PRs with full context on what changed, why it matters, and what to review — not just a version bump.",
  },
];

function Features() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-3xl font-bold sm:text-4xl">
          What makes DepBrief different
        </h2>
        <p className="mx-auto mb-14 max-w-2xl text-center text-muted">
          Dependency updates shouldn&rsquo;t be a guessing game. DepBrief gives
          you the context you actually need.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-card-border bg-card-bg p-8"
            >
              <h3 className="mb-2 text-lg font-semibold text-accent">
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How it works ─── */
const steps = [
  {
    num: "1",
    title: "Install the GitHub App",
    description: "One click. No config files, no CLI. Just authorize and go.",
  },
  {
    num: "2",
    title: "DepBrief scans your repo",
    description:
      "We analyze your import graph, map every dependency call site, and cross-reference upstream changelogs and CVEs.",
  },
  {
    num: "3",
    title: "Get a real PR",
    description:
      "You receive a pull request with a structured summary: what changed, what it affects in your code, and whether you were exposed.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-14 text-center text-3xl font-bold sm:text-4xl">
          How it works
        </h2>

        <div className="grid gap-10 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.num} className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-accent-dim text-lg font-bold text-accent">
                {s.num}
              </div>
              <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Waitlist ─── */
function Waitlist() {
  return (
    <section id="waitlist" className="px-6 py-24">
      <div className="mx-auto max-w-xl rounded-2xl border border-card-border bg-card-bg p-10 text-center">
        <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
          Get early access
        </h2>
        <p className="mb-8 text-muted">
          DepBrief is in private beta. Drop your email and we&rsquo;ll let you
          know when it&rsquo;s your turn.
        </p>

        <form
          action="https://formspree.io/f/placeholder"
          method="POST"
          className="flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            name="email"
            required
            placeholder="you@company.com"
            className="flex-1 rounded-lg border border-card-border bg-[#0a0a0f] px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
          <button
            type="submit"
            className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-[#0a0a0f] transition-opacity hover:opacity-90"
          >
            Join the waitlist
          </button>
        </form>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="mt-auto border-t border-card-border px-6 py-8 text-center text-sm text-muted">
      Built by{" "}
      <a
        href="https://owen-devereaux.com"
        className="text-foreground underline underline-offset-4 hover:text-accent"
        target="_blank"
        rel="noopener noreferrer"
      >
        Owen Devereaux
      </a>
    </footer>
  );
}
