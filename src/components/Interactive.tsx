"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { day, numbers, weights } from "@/content/site";
import { SectionHead } from "./ui";
import { useInView } from "./Reveal";

/* 04 · A DAY IN ELEVENTH (auto-advancing timeline) -------------------------------- */
const STEP_MS = 4200;

export function Day() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView<HTMLElement>(0.35, false);

  useEffect(() => {
    if (!inView || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % day.length), STEP_MS);
    return () => clearTimeout(id);
  }, [active, inView, paused]);

  const cur = day[active];
  return (
    <section ref={ref} className={`sec ink day ${inView && !paused ? "is-playing" : ""}`} id="day">
      <SectionHead n={4} label="Lookbook" right={cur.time} />
      <div className="day__wrap">
        <div className="day__copy">
          <h2 className="h2">
            A day in
            <br />
            Eleventh,
            <br />
            <span className="script">styled.</span>
          </h2>
          <div className="day__now" aria-live="polite">
            <span className="day__big">{cur.time.slice(0, 2)}</span>
            <span className="mono">
              {cur.time.slice(2)} · {cur.piece}
            </span>
          </div>
        </div>
        <div className="day__stage">
          {day.map((d, i) => (
            <Image
              key={d.img}
              src={d.img}
              alt={`${d.title}: ${d.piece}`}
              fill
              sizes="(max-width: 900px) 100vw, 60vw"
              className={i === active ? "is-on" : ""}
              style={{ objectPosition: d.pos }}
            />
          ))}
        </div>
      </div>
      <ol className="day__steps" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {day.map((d, i) => (
          <li key={d.time} className={i === active ? "is-on" : ""}>
            <button type="button" onClick={() => setActive(i)} aria-pressed={i === active}>
              <span className="day__bar" style={{ animationDuration: `${STEP_MS}ms` }} key={i === active ? `on-${active}` : "off"} />
              <span className="day__time">{d.time}</span>
              <span className="mono">
                {d.title}
                <br />
                <span className="dim">{d.piece}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* 06 · IN NUMBERS (count up once in view) ---------------------------------------- */
export function Count({ to, run, delay = 0, duration = 1600 }: { to: number; run: boolean; delay?: number; duration?: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setV(to));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const t0 = performance.now() + delay;
    const step = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0) / duration));
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to, delay, duration]);
  return <>{v}</>;
}

export function Numbers() {
  const [ref, inView] = useInView<HTMLElement>(0.3);
  return (
    <section ref={ref} className="sec paper numbers" id="numbers">
      <SectionHead n={6} label="In numbers" />
      <h2 className="sr-only">Eleventh in numbers</h2>
      <ul className="numbers__list">
        {numbers.map((n) => (
          <li key={n.label}>
            <span className="numbers__n">
              <Count to={n.value} run={inView} />
            </span>
            <span className="mono">{n.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 02 · WEIGHT: lines draw in, numbers count up, bars fill to their share of 360 GSM */
const STAGGER = 140;
const TOP = 360;

export function WeightBlock() {
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  const heroI = weights.length;
  return (
    <div ref={ref} className={`weight ${inView ? "is-in" : ""}`}>
      <ol className="weight__list">
        {weights.map((w, i) => (
          <li key={w.gsm} style={{ "--i": i, "--w": w.gsm / TOP } as CSSProperties}>
            <span className="weight__n">
              <span aria-hidden="true">
                <Count to={w.gsm} run={inView} delay={i * STAGGER} duration={1100} />
              </span>
              <span className="sr-only">{w.gsm} GSM</span>
            </span>
            <span className="mono ta-r weight__label">
              {w.label[0]}
              {w.label[1] && (
                <>
                  <br />
                  <span className="dim">{w.label[1]}</span>
                </>
              )}
            </span>
            <span className="weight__bar" aria-hidden="true" />
          </li>
        ))}
        <li className="weight__hero" style={{ "--i": heroI, "--w": 1 } as CSSProperties}>
          <span className="weight__n">
            <span aria-hidden="true">
              <Count to={TOP} run={inView} delay={heroI * STAGGER} duration={1900} />
            </span>
            <span className="sr-only">{TOP}</span>
            <sup className="mono">GSM</sup>
          </span>
          <span className="mono ta-r weight__label">
            The Everyday Shorts
            <br />
            <span className="dim">Black · Heather grey · Charcoal · Navy</span>
          </span>
          <span className="weight__bar" aria-hidden="true" />
        </li>
      </ol>
      <figure className="weight__img">
        <Image
          src="/img/shorts-everyday.webp"
          alt="The Everyday Shorts in black, heather grey, charcoal and navy"
          fill
          sizes="(max-width: 900px) 100vw, 25vw"
        />
        <figcaption className="mono">
          <span>EVERYDAY_SHORTS.JPG</span>
          <span>₦20,000</span>
        </figcaption>
      </figure>
    </div>
  );
}
