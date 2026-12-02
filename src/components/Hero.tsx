"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site, nav } from "@/content/site";
import { Logo } from "./Logo";
import { Arrow, Pin } from "./ui";

const INTRO_KEY = "eleventh-intro";
const INTRO_MS = 2600;

/**
 * Full-screen video hero. Desktop gets the landscape walk-through of Eleventh HQ,
 * phones get the portrait campaign film. Only the one that fits is downloaded.
 */
export function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<{ mp4: string; poster: string } | null>(null);
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 4/5)");
    const pick = () =>
      setSrc(
        mq.matches
          ? {
              mp4: "/video/campaign.mp4",
              poster: "/video/campaign-poster.webp",
            }
          : { mp4: "/video/store.mp4", poster: "/video/store-poster.webp" },
      );
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v || !src) return;
    v.load();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
  }, [src]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menu);
  }, [menu]);

  // Intro: let the film play on its own for a moment, counting up, then build the hero in.
  useEffect(() => {
    const html = document.documentElement;
    if (!src || !html.classList.contains("intro")) return;
    let raf = 0;
    let t0 = 0;
    const finish = () => {
      html.classList.remove("intro");
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* ignore */
      }
    };
    const start = () => {
      if (t0) return;
      t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / INTRO_MS);
        setProgress(p);
        if (p < 1) raf = requestAnimationFrame(step);
        else finish();
      };
      raf = requestAnimationFrame(step);
    };
    const v = video.current;
    v?.addEventListener("playing", start, { once: true });
    const fallback = setTimeout(start, 900); // slow connection: don't wait on the video forever
    const skip = () => finish();
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
      v?.removeEventListener("playing", start);
      window.removeEventListener("keydown", skip);
    };
  }, [src]);

  const skipIntro = () => {
    document.documentElement.classList.remove("intro");
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <header className="hero" id="top">
      <div className="hero__media" aria-hidden="true">
        {src && (
          <video ref={video} muted loop playsInline autoPlay preload="auto" poster={src.poster}>
            <source src={src.mp4} type="video/mp4" />
          </video>
        )}
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="loader mono" aria-hidden="true" onClick={skipIntro}>
        <div className="loader__top">
          <span>
            {site.club}
            <br />
            <span className="dim">Abuja — Est. {site.est}</span>
          </span>
          <button type="button" className="loader__skip mono" tabIndex={-1}>
            Skip
          </button>
        </div>
        <div className="loader__bottom">
          <span className="dim">Grind never stops</span>
          <span className="loader__count">{String(Math.round(progress * 100)).padStart(3, "0")}</span>
        </div>
        <div className="loader__bar">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>

      <nav className="topbar mono" aria-label="Main">
        <a href="#top" className="topbar__brand" aria-label="Eleventh Clothing, home">
          <Logo className="topbar__logo" />
          <span>
            {site.club}
            <br />
            <span className="dim">Clothing</span>
          </span>
        </a>
        <div className="topbar__right">
          <ul className="topbar__links hide-sm">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <button type="button" className="pill-btn show-sm" onClick={() => setMenu(true)} aria-expanded={menu} aria-controls="menu">
            Menu
          </button>
        </div>
      </nav>

      <div className={`menu ${menu ? "is-open" : ""}`} id="menu" aria-hidden={!menu}>
        <button type="button" className="pill-btn menu__close mono" onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
          Close
        </button>
        <ul>
          {nav.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mono dim">
          {site.address}, {site.area}
        </p>
      </div>

      <div className="hero__copy">
        <h1 className="hero__title">
          <span className="script">The</span> uniform
          <br />
          of the relentless.
        </h1>
        <div className="hero__side">
          <p className="hero__lede">
            Heavyweight everyday essentials from Abuja, for the ones who wake up hungry and go to bed plotting the next move.
          </p>
        </div>
      </div>

      <div className="hero__foot">
        <div className="hero__ctas">
          <a href="#hq" className="cta cta--ghost">
            <span className="cta__label">
              <Pin />
              Visit Eleventh HQ
            </span>
          </a>
          <Link href="/shop" className="cta">
            <span>Shop the drop</span>
            <Arrow />
          </Link>
        </div>
        <div className="hero__meta mono">
          <span>
            Abuja — Nigeria
            <br />
            <span className="dim">Est. {site.est}</span>
          </span>
          <span className="ta-r">
            Scroll ↓
            <br />
            <span className="dim">06:00 → 23:00</span>
          </span>
        </div>
        <Logo className="hero__word" />
      </div>
    </header>
  );
}
