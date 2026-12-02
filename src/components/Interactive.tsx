"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { day, caps, numbers } from "@/content/site";
import { products, naira } from "@/content/products";
import { addToBag } from "@/lib/shop";
import { ProductCard } from "./shop/ProductCard";
import { SectionHead, Arrow } from "./ui";
import { Reveal, useInView } from "./Reveal";
import Link from "next/link";

/* 04 · SHOP: a short edit on the homepage, the full catalogue lives on /shop */
const PICKS = ["hustle-culture-tee", "everyday-tank", "everyday-shorts", "two-tone-cap"];

export function Shop() {
  const picks = PICKS.map((s) => products.find((p) => p.slug === s)!).filter(Boolean);
  return (
    <section className="sec paper shop" id="shop">
      <SectionHead n={4} label="The drop" />
      <div className="sig__head">
        <Reveal as="h2" className="h2">
          Everyday
          <br />
          essentials.
        </Reveal>
        <Link href="/shop" className="ulink mono">
          Shop all {products.length} pieces <Arrow />
        </Link>
      </div>
      <ul className="grid">
        {picks.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 80}>
            <ProductCard p={p} />
          </Reveal>
        ))}
      </ul>
      <div className="shop__more">
        <Link href="/shop" className="cta">
          <span>View all products</span>
          <Arrow />
        </Link>
      </div>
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
            <span className="mono">K · {cur.piece}</span>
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
            <Image
              key={c.img}
              src={c.img}
              alt={`${c.name} two-tone cap`}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className={k === i ? "is-on" : ""}
            />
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
                  <span
                    className="caps__sw"
                    style={{
                      background: `linear-gradient(135deg, ${c.a} 50%, ${c.b} 50%)`,
                    }}
                  />
                  <span>{c.name}</span>
                  <span className="mono dim">0{k + 1}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="caps__buy">
            <span className="rows__n">
              <small className="mono">₦</small>20
              <small className="mono">,000</small>
            </span>
            <button type="button" className="cta" onClick={() => addToBag("two-tone-cap", caps[i].name, "One size")}>
              <span>Add the {caps[i].name}</span>
              <Arrow />
            </button>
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
