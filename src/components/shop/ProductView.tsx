"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { type Product, naira, products } from "@/content/products";
import { site } from "@/content/site";
import { addToBag, useShop, toggleSaved } from "@/lib/shop";
import { Qty } from "./Chrome";
import { ProductCard, Swatch } from "./ProductCard";
import { Heart, Check } from "./icons";

export function ProductView({ p }: { p: Product }) {
  const { saved } = useShop();
  const [colour, setColour] = useState(p.colours[0].name);
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [qty, setQtyState] = useState(1);
  const [nudge, setNudge] = useState(false);
  const [added, setAdded] = useState(false);

  // Gallery: the chosen colour's image first, then the rest.
  const colourImg = p.colours.find((c) => c.name === colour)?.img;
  const gallery = colourImg
    ? [
        p.images.find((i) => i.src === colourImg) ?? {
          src: colourImg,
          alt: `${p.name} in ${colour}`,
        },
        ...p.images.filter((i) => i.src !== colourImg),
      ]
    : p.images;
  const [shown, setShown] = useState(0);
  const current = gallery[Math.min(shown, gallery.length - 1)];

  const isSaved = saved.includes(p.slug);
  const related = products.filter((x) => x.slug !== p.slug && x.category !== p.category).slice(0, 4);

  const add = (then?: "bag") => {
    if (!size) {
      setNudge(true);
      return;
    }
    addToBag(p.slug, colour, size, qty, { open: then === "bag" });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <>
      <div className="pdp">
        <div className="pdp__gallery">
          <div className="pdp__main">
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="(max-width: 900px) 100vw, 55vw" preload />
            <span className="pdp__count mono">
              0{Math.min(shown, gallery.length - 1) + 1} / 0{gallery.length}
            </span>
          </div>
          {gallery.length > 1 && (
            <ul className="pdp__thumbs" aria-label="More images">
              {gallery.map((g, i) => (
                <li key={g.src}>
                  <button
                    type="button"
                    onClick={() => setShown(i)}
                    aria-pressed={g.src === current.src}
                    aria-label={`Show image ${i + 1}: ${g.alt}`}
                  >
                    <Image src={g.src} alt="" fill sizes="96px" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pdp__info">
          <nav className="mono dim crumbs" aria-label="Breadcrumb">
            <Link href="/shop">Shop</Link> / <span>{p.kind}</span>
          </nav>
          <h1 className="pdp__title">{p.name}</h1>
          <p className="pdp__price">{naira(p.price)}</p>
          <p className="body-lg pdp__blurb">{p.blurb}</p>

          <fieldset className="opt">
            <legend className="mono">
              Colour <span className="dim">· {colour}</span>
            </legend>
            <div className="opt__swatches">
              {p.colours.map((c) => (
                <label key={c.name} className="opt__sw" title={c.name}>
                  <input
                    type="radio"
                    name="colour"
                    value={c.name}
                    checked={c.name === colour}
                    onChange={() => {
                      setColour(c.name);
                      setShown(0);
                    }}
                  />
                  <Swatch hex={c.hex} hex2={c.hex2} size={30} />
                  <span className="sr-only">{c.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className={`opt ${nudge && !size ? "opt--nudge" : ""}`}>
            <legend className="mono">
              Size {size ? <span className="dim">· {size}</span> : <span className="opt__hint">· Select a size</span>}
            </legend>
            <div className="opt__sizes">
              {p.sizes.map((s) => (
                <label key={s} className="opt__size">
                  <input
                    type="radio"
                    name="size"
                    value={s}
                    checked={s === size}
                    onChange={() => {
                      setSize(s);
                      setNudge(false);
                    }}
                  />
                  <span className="mono">{s}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="pdp__buy">
            <Qty value={qty} onChange={(n) => setQtyState(Math.max(1, Math.min(10, n)))} label={p.name} />
            <button type="button" className="cta cta--full" onClick={() => add()}>
              <span>{added ? "Added" : size ? "Add to bag" : "Select a size"}</span>
              {added ? <Check /> : <span>{naira(p.price * qty)}</span>}
            </button>
            <button
              type="button"
              className={`heart heart--lg ${isSaved ? "is-on" : ""}`}
              onClick={() => toggleSaved(p.slug)}
              aria-pressed={isSaved}
              aria-label={isSaved ? "Remove from saved" : "Save for later"}
            >
              <Heart filled={isSaved} />
            </button>
          </div>
          <button type="button" className="cta cta--ghost cta--full pdp__now" onClick={() => add("bag")}>
            <span>Buy it now</span>
          </button>
          {nudge && !size && (
            <p className="mono opt__hint" role="alert">
              Pick a size first.
            </p>
          )}

          <div className="acc">
            <details open>
              <summary className="mono">Details</summary>
              <ul>
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </details>
            <details>
              <summary className="mono">Size &amp; fit</summary>
              <p>
                {p.category === "caps"
                  ? "One size, with an adjustable strap at the back."
                  : "Cut for a relaxed, boxy fit, as worn in the photos. Not sure which size to take? Send us your height and usual size in the DMs and we’ll help you pick."}
              </p>
            </details>
            <details>
              <summary className="mono">Pick-up &amp; delivery</summary>
              <p>
                Free pick-up from Eleventh HQ, {site.address}, {site.area}. Want it delivered? Choose delivery at checkout and we’ll confirm
                availability and the fee for your area before anything ships.
              </p>
            </details>
          </div>
        </div>
      </div>

      <section className="related">
        <div className="sig__head">
          <h2 className="h2">Complete the fit.</h2>
          <Link href="/shop" className="ulink mono">
            All products
          </Link>
        </div>
        <ul className="grid grid--flat">
          {related.map((r) => (
            <li key={r.slug}>
              <ProductCard p={r} />
            </li>
          ))}
        </ul>
      </section>

      <div className="pdp__sticky">
        <span>
          <strong>{p.name}</strong>
          <span className="mono dim">
            {colour}
            {size ? ` · ${size}` : ""} · {naira(p.price)}
          </span>
        </span>
        <button
          type="button"
          className="cta"
          onClick={() => (size ? add() : document.querySelector(".opt__sizes")?.scrollIntoView({ block: "center" }))}
        >
          <span>{size ? "Add to bag" : "Select size"}</span>
        </button>
      </div>
    </>
  );
}
