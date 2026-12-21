import React from "react";
import { Section, Reveal } from "./Signal";
import { ArrowUpRight } from "./Icons";
import garminMcp from "../assets/portfolio/garmin-mcp.svg";

const second = {
  src: garminMcp,
  title: "garmin-mcp",
  blurb:
    "A local-first MCP server that lets an AI assistant read Garmin activities, sleep and HRV, and build interval workouts that sync to your watch. The password is never stored, there is no backend or telemetry, and CI enforces the network boundary.",
  stack: ["Python", "MCP", "uv", "pyright"],
  href: "https://github.com/agogte/garmin_mcp",
};

const showcase = {
  title: "Feature Flag Service",
  blurb:
    "A production-shaped feature flag platform written in Go. The evaluation engine resolves a flag for a given user through override lists, segment targeting, and sticky percentage rollouts. Sticky means the same user always lands on the same side of a 30% rollout, which is what makes gradual releases measurable instead of noisy.",
  capabilities: [
    ["Evaluation engine", "Override lists, segment rules, sticky % rollouts"],
    ["Persistence", "SQLite-backed flag store, seeded on first run"],
    ["Operability", "Health and metrics endpoints, eval + error counters"],
    ["Interface", "REST API with Swagger UI, plus a live demo client"],
  ],
  stack: ["Go", "SQLite", "Docker Compose", "Swagger"],
  href: "https://github.com/agogte/feature-flag-service",
};

const Showcase = () => (
  <Section name="showcase" tone="dark">
    <Reveal className="text-center">
      <p className="tagline">The one to read first.</p>
      <h2 className="display mt-1.5">{showcase.title}</h2>
      <p className="mx-auto mt-3.5 max-w-[780px] text-balance text-ink-2">
        {showcase.blurb}
      </p>
      <p className="caption mt-2.5 text-ink-3">{showcase.stack.join(" · ")}</p>
      <a
        href={showcase.href}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary mt-6"
      >
        Read the source
      </a>
    </Reveal>

    <Reveal delay={80}>
      <dl className="mt-8 grid gap-5 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-4">
        {showcase.capabilities.map(([term, detail]) => (
          <div key={term}>
            <dt className="headline">{term}</dt>
            <dd className="caption mt-1 text-ink-3">{detail}</dd>
          </div>
        ))}
      </dl>
    </Reveal>

    <Reveal delay={160} className="mt-8">
      <a
        href={second.href}
        target="_blank"
        rel="noopener noreferrer"
        className="card card-link group grid gap-x-5 gap-y-3 p-[22px] md:grid-cols-[auto_1fr_auto] md:items-center"
      >
        <img src={second.src} alt="" width={44} height={44} className="h-11 w-11 object-contain" />

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <h3 className="headline">{second.title}</h3>
            <p className="caption text-ink-3">{second.stack.join(" · ")}</p>
          </div>
          <p className="caption mt-1 text-ink-2">{second.blurb}</p>
        </div>

        <span className="flex items-center gap-1 text-accent">
          View
          <ArrowUpRight size={14} className="nudge" />
        </span>
      </a>
    </Reveal>
  </Section>
);

export default Showcase;
