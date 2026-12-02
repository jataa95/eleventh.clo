"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site, nav, heroFiles } from "@/content/site";
import { AbujaClock } from "./ui";
import { Logo } from "./Logo";
import { ShopButtons } from "./shop/Chrome";

/**
 * Full-screen video hero. Desktop gets the landscape walk-through of Eleventh HQ,
 * phones get the portrait campaign film. Only the one that fits is downloaded.
 */
export function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<{ mp4: string; poster: string } | null>(null);
  const [sound, setSound] = useState(false);
  const [peek, setPeek] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);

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

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = sound;
    if (!sound) v.play().catch(() => {});
    setSound(!sound);
  };

  return (
    <header className="hero" id="top">
      <div className="hero__media" aria-hidden="true">
        {src && (
          <video ref={video} muted loop playsInline autoPlay preload="auto" poster={src.poster}>
            <source src={src.mp4} type="video/mp4" />
          </video>
        )}
        {heroFiles.map((f, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f.src} src={f.src} alt="" className={`hero__peek ${peek === i ? "is-on" : ""}`} loading="lazy" />
        ))}
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <nav className="topbar mono" aria-label="Main">
        <a href="#top" className="topbar__brand" aria-label="Eleventh Clothing, home">
          <Logo className="topbar__logo" />
          <span>
            {site.club}
            <br />
            <span className="dim">Clothing</span>
          </span>
        </a>
        <span className="topbar__meta hide-sm">
          Abuja — Nigeria
          <br />
          <span className="dim">Est. {site.est}</span>
        </span>
        <ul className="topbar__links hide-sm">
          {nav.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <div className="topbar__right">
          <span className="hide-sm">
            Abuja: <AbujaClock />
            <br />
            <span className="dim">The eleventh hour</span>
          </span>
          <div className="topbar__btns">
            <button type="button" className="pill-btn" onClick={toggleSound} aria-pressed={sound}>
              Sound {sound ? "on" : "off"}
            </button>
            <ShopButtons compact />
          </div>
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
          <div className="hero__ctas mono">
            <Link href="/shop" className="ulink">
              Shop the drop
            </Link>
            <a href="#hq" className="ulink">
              Visit Eleventh HQ
            </a>
          </div>
        </div>
      </div>

      <div className="hero__foot">
        <div className="hero__meta mono">
          <span>
            Sizes {site.sizes}
            <br />
            <span className="dim">Heavyweight cotton</span>
          </span>
          <span className="hide-sm">
            {site.coords.lat}
            <br />
            {site.coords.lng}
          </span>
          <span className="hero__files hide-sm">
            {heroFiles.map((f, i) => (
              <button
                key={f.label}
                type="button"
                onMouseEnter={() => setPeek(i)}
                onMouseLeave={() => setPeek(null)}
                onFocus={() => setPeek(i)}
                onBlur={() => setPeek(null)}
              >
                {f.label}
              </button>
            ))}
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
