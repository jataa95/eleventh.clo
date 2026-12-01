"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site, products, day, caps, numbers, naira } from "@/content/site";
import { SectionHead, Arrow } from "./ui";
import { Reveal, useInView } from "./Reveal";

/* 04 · SHOP -------------------------------------------------------------------- */
export function Shop() {
  return (
    <section className="sec paper shop" id="shop">
      <SectionHead n={4} label="The drop" />
      <div className="sig__head">
        <Reveal as="h2" className="h2">
          Everyday
          <br />
          essentials.
        </Reveal>
        <a href={site.shop} target="_blank" rel="noreferrer" className="ulink mono">
          Full store <Arrow />
        </a>
      </div>
      <ul className="grid">
        {products.map((p, i) => (
          <Reveal as="li" key={p.name} className="card" delay={(i % 4) * 80}>
            <a href={site.dm} target="_blank" rel="noreferrer" aria-label={`Order the ${p.name}, ${naira(p.price)}, on Instagram`}>
              <figure className="card__img">
                <Image src={p.img} alt={p.alt} fill sizes="(max-width: 700px) 50vw, 25vw" />
                <Image src={p.hover} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" className="card__alt" />
                {p.tag && <span className="card__tag mono">{p.tag}</span>}
                <span className="card__order mono">
                  Order in the DMs <Arrow />
                </span>
              </figure>
              <div className="card__row">
                <h3>{p.name}</h3>
                <span className="mono">{naira(p.price)}</span>
              </div>
              <div className="card__row mono dim">
                <span>{p.kind}</span>
                <span className="swatches" aria-label={`${p.colours.length} colours`}>
                  {p.colours.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* 05 · A DAY IN ELEVENTH (auto-advancing timeline) -------------------------------- */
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
      <SectionHead n={5} label="Lookbook" right={cur.time} />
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
            <span className="day__big">{cur.price}</span>
            <span className="mono">
              K · {cur.piece}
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
                <span className="dim">{naira(d.price * 1000)}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* 06 · CAPS ---------------------------------------------------------------------- */
export function Caps() {
  const [i, setI] = useState(0);
  return (
    <section className="sec paper caps" id="caps">
      <SectionHead n={6} label="Caps" />
      <div className="split split--top">
        <div className="caps__stage">
          {caps.map((c, k) => (
            <Image key={c.img} src={c.img} alt={`${c.name} two-tone cap`} fill sizes="(max-width: 900px) 100vw, 50vw" className={k === i ? "is-on" : ""} />
          ))}
          <span className="caps__count mono">
            0{i + 1} / 0{caps.length}
          </span>
        </div>
        <div className="caps__side">
          <Reveal as="h2" className="h2">
            Five colourways.
            <br />
            One fit.
          </Reveal>
          <p className="body-lg narrow">Don’t just admire them. Pick your favourite and complete your fit.</p>
          <ul className="caps__list" role="radiogroup" aria-label="Cap colourway">
            {caps.map((c, k) => (
              <li key={c.name}>
                <button type="button" role="radio" aria-checked={k === i} onClick={() => setI(k)} onMouseEnter={() => setI(k)}>
                  <span className="caps__sw" style={{ background: `linear-gradient(135deg, ${c.a} 50%, ${c.b} 50%)` }} />
                  <span>{c.name}</span>
                  <span className="mono dim">0{k + 1}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="caps__buy">
            <span className="rows__n">
              <small className="mono">₦</small>20<small className="mono">,000</small>
            </span>
            <a className="cta" href={site.dm} target="_blank" rel="noreferrer">
              <span>Get the {caps[i].name}</span>
              <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 08 · IN NUMBERS (count up once in view) ---------------------------------------- */
function Count({ to, run }: { to: number; run: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setV(to));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{v}</>;
}

export function Numbers() {
  const [ref, inView] = useInView<HTMLElement>(0.3);
  return (
    <section ref={ref} className="sec paper numbers" id="numbers">
      <SectionHead n={8} label="In numbers" />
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
