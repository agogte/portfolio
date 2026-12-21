import React from "react";
import { Link } from "react-scroll";
import FlagCanvas from "./FlagCanvas";
import { Section, Reveal, CountUp, NAV_HEIGHT } from "./Signal";

const stats = [
  { value: "+40%", label: "Throughput on a 10k+ txn platform" },
  { value: "−35%", label: "P95 latency under production load" },
  { value: "−55%", label: "Mean time to recovery" },
  { value: "99.99%", label: "Uptime across blue/green releases" },
];

const Home = () => (
  <Section name="Home" className="mt-[var(--nav-h)]">
    <Reveal className="text-center">
      <p className="caption font-semibold text-ink-3">
        Software Engineer · Washington, DC
      </p>

      <h1 className="display mt-2.5">
        Ship to 1% before you ship to everyone.
      </h1>

      <p className="lead mx-auto mt-3.5 max-w-[60ch]">
        I build event-driven platforms, high-throughput APIs, and the release
        tooling that makes them safe to change, including the Go feature-flag
        service running in this diagram.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
        <Link
          to="portfolio"
          href="#portfolio"
          smooth
          duration={600}
          offset={-NAV_HEIGHT}
          className="btn-primary"
        >
          See the work
        </Link>
        <a
          href="https://drive.google.com/file/d/1H424_5anQ3FpUGUav1ksSkjZgN7b4kjN/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
        >
          Résumé
        </a>
      </div>
    </Reveal>

    <Reveal delay={80} className="mt-7">
      <FlagCanvas />
    </Reveal>

    <Reveal
      delay={160}
      className="mt-7 grid grid-cols-2 gap-x-5 gap-y-6 text-center lg:grid-cols-4"
    >
      {stats.map(({ value, label }) => (
        <div key={label}>
          <CountUp
            value={value}
            className="block text-[28px] font-semibold leading-[1.14] tabular-nums"
          />
          <p className="caption mt-0.5 text-balance text-ink-3">{label}</p>
        </div>
      ))}
    </Reveal>
  </Section>
);

export default Home;
