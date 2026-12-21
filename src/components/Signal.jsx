import React, { useEffect, useMemo, useRef, useState } from "react";
import { prefersReducedMotion } from "../motion";

// Matches --nav-h; react-scroll needs the number.
export const NAV_HEIGHT = 44;

export const CountUp = ({
  value,
  duration = 1800,
  delay = 250,
  className = "",
}) => {
  const ref = useRef(null);
  const [current, setCurrent] = useState(0);

  const parsed = useMemo(() => {
    const match = String(value).match(/^(\D*?)([\d.]+)(.*)$/);
    if (!match) return null;
    const [, prefix, digits, suffix] = match;
    return {
      prefix,
      suffix,
      target: parseFloat(digits),
      decimals: (digits.split(".")[1] || "").length,
    };
  }, [value]);

  useEffect(() => {
    if (!parsed) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    if (prefersReducedMotion()) {
      setCurrent(parsed.target);
      return undefined;
    }

    let raf = 0;
    let timer = 0;
    let running = false;

    const run = () => {
      let startedAt = 0;
      const tick = (now) => {
        if (!startedAt) startedAt = now;
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCurrent(parsed.target * eased);
        if (progress < 1) raf = requestAnimationFrame(tick);
        else running = false;
      };
      raf = requestAnimationFrame(tick);
    };

    // Same trigger point as Reveal, so the count starts once the stats are
    // visible rather than finishing while they fade in. Replays on re-entry.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || running) return;
        running = true;
        setCurrent(0);
        clearTimeout(timer);
        timer = setTimeout(run, delay);
      },
      { threshold: 0.25, rootMargin: "0px 0px -8% 0px" }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [parsed, duration, delay]);

  if (!parsed) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {parsed.prefix}
        {current.toFixed(parsed.decimals)}
        {parsed.suffix}
      </span>
    </span>
  );
};

export const Reveal = ({ as: Tag = "div", delay = 0, className = "", children }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <Tag
      ref={ref}
      style={shown && delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${shown ? "is-in" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
};

const TONES = {
  base: "bg-canvas",
  alt: "bg-alt",
  dark: "on-dark bg-tile",
};

// Full-bleed tile. The change of tone between neighbours is the divider, and
// each one fills the screen below the nav where the content allows.
export const Section = ({ name, tone = "base", className = "", children }) => (
  <section
    name={name}
    id={name}
    className={`scroll-mt-[var(--nav-h)] md:flex md:min-h-[min(calc(100svh-var(--nav-h)),900px)] md:items-center ${TONES[tone]} ${className}`}
  >
    <div className="mx-auto w-full max-w-shell px-6 py-16 md:py-11">{children}</div>
  </section>
);

export const SectionHead = ({
  eyebrow,
  title,
  note,
  className = "mb-9 text-center",
}) => (
  <Reveal className={className}>
    <p className="tagline">{eyebrow}</p>
    <h2 className="title mt-1.5">{title}</h2>
    {note && <p className="lead mx-auto mt-3.5 max-w-[46ch]">{note}</p>}
  </Reveal>
);
