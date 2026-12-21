import React, { useLayoutEffect, useRef, useState } from "react";
import WorkExperienceDataset from "../assets/data/WorkExperienceDataset";
import { Section, SectionHead, Reveal } from "./Signal";

const roles = WorkExperienceDataset.slice().reverse();

const WorkExperience = () => {
  const [active, setActive] = useState(0);
  const [pill, setPill] = useState(null);
  const tabsRef = useRef([]);

  // One selection ring that travels between tabs. Its transition is a
  // spring on transform and size, so clicking again mid-flight redirects it.
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabsRef.current[active];
      if (!el) return;
      setPill({
        x: el.offsetLeft,
        y: el.offsetTop,
        w: el.offsetWidth,
        h: el.offsetHeight,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const onKeyDown = (event) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (event.key in keys) next = (active + keys[event.key] + roles.length) % roles.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = roles.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <Section name="WorkExperience">
      <SectionHead eyebrow="Experience" title="Where the systems ran." />

      <Reveal>
        <div className="-mx-6 overflow-x-auto px-6 py-1.5">
          <div
            role="tablist"
            aria-label="Roles"
            onKeyDown={onKeyDown}
            className="relative mx-auto flex w-max gap-3"
          >
            {roles.map((r, i) => {
              const on = i === active;
              return (
                <button
                  key={r.id}
                  ref={(el) => (tabsRef.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`role-tab-${r.id}`}
                  aria-selected={on}
                  aria-controls={`role-panel-${r.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className="caption card-link max-w-[230px] rounded-full border border-line bg-surface px-[22px] py-2 text-center md:max-w-none md:whitespace-nowrap"
                >
                  <span className="block font-semibold">{r.company}</span>
                  <span className="block text-ink-3 tabular-nums">
                    {r.fromDate} – {r.toDate}
                  </span>
                </button>
              );
            })}
            {pill && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 rounded-full border-2 border-focus transition-[transform,width,height] duration-[var(--dur-snappy)]"
                style={{
                  width: pill.w,
                  height: pill.h,
                  transform: `translate(${pill.x}px, ${pill.y}px)`,
                }}
              />
            )}
          </div>
        </div>

        {/* On wide screens the panels share one grid cell, so the section keeps
            its height and the tabs stay put when the role changes. */}
        <div className="mt-6 grid">
          {roles.map((r, i) => {
            const on = i === active;
            return (
              <div
                key={r.id}
                role="tabpanel"
                id={`role-panel-${r.id}`}
                aria-labelledby={`role-tab-${r.id}`}
                aria-hidden={!on}
                className={`[grid-area:1/1] ${on ? "fade-in" : "hidden md:invisible md:block"}`}
              >
                <div className="flex flex-wrap items-baseline justify-center gap-x-2">
                  <h3 className="tagline">{r.title}</h3>
                  <p className="caption text-ink-3">{r.location}</p>
                </div>

                <ul className="mt-4 grid gap-x-11 gap-y-4 md:grid-cols-2">
                  {r.highlights.map((point) => (
                    <li
                      key={point}
                      className="border-t border-line pt-3 text-[15px] leading-[1.45] tracking-[-0.25px] text-ink-2"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
};

export default WorkExperience;
