import Image from "next/image";
import Link from "next/link";
import { site, signatures, weights, prices, marquee } from "@/content/site";
import { SectionHead, Arrow } from "./ui";
import { Reveal } from "./Reveal";

/* 01 · STATEMENT ------------------------------------------------------------ */
function Pill({ src, alt, pos = "50% 50%" }: { src: string; alt: string; pos?: string }) {
  return (
    <span className="pill-img">
      <Image src={src} alt={alt} fill sizes="220px" style={{ objectPosition: pos }} />
    </span>
  );
}

export function Statement() {
  return (
    <section className="sec paper statement" id="statement">
      <SectionHead n={1} label="Statement" />
      <Reveal as="h2" className="statement__title">
        The streets don’t wait. <Pill src="/img/tee-hustle-culture-black.webp" alt="Hustle Culture tee" pos="50% 40%" /> The game moves
        fast. Only the hungry <Pill src="/img/rack-four-tees.webp" alt="Four tees on a rail" pos="50% 45%" /> make it{" "}
        <Pill src="/img/campaign-for-the-culture.webp" alt="Model holding Eleventh tees" pos="50% 25%" /> last.
      </Reveal>
      <div className="split split--foot">
        <p className="mono">
          Stitch by stitch
          <br />
          <span className="dim">Move by move</span>
        </p>
        <div className="split__r">
          <Reveal as="p" className="body-lg">
            Success isn’t found, it’s built. Every piece in the Eleventh collection tells a story of late nights, early mornings, risks
            taken and doors kicked open.
          </Reveal>
          <span className="mono hide-sm">MANIFESTO.TXT</span>
        </div>
      </div>
    </section>
  );
}

/* Full-bleed photo break -------------------------------------------------- */
export function Bleed() {
  return (
    <section className="bleed" aria-label="The rack">
      <div className="bleed__frame">
        <Image
          src="/img/rack-model.webp"
          alt="Model with Eleventh tees on a clothes rail"
          fill
          sizes="100vw"
          style={{ objectPosition: "50% 40%" }}
        />
        <p className="bleed__cap mono">
          <span>Late nights · Early mornings · Risks taken · Doors kicked open</span>
          <span className="hide-sm">THE_RACK.JPG</span>
        </p>
      </div>
      <Reveal as="p" className="bleed__quote">
        Hustle isn’t a mood. It’s a <em className="script">uniform.</em>
      </Reveal>
    </section>
  );
}

/* 02 · WEIGHT ----------------------------------------------------------------- */
export function Weight() {
  return (
    <section className="sec paper" id="weight">
      <SectionHead n={2} label="Weight" />
      <div className="split split--top">
        <div>
          <Reveal as="h2" className="h2">
            Quality has
            <br />a number.
          </Reveal>
          <Reveal as="p" className="body-lg narrow" delay={100}>
            You can feel it the second you pick it up. The Everyday Shorts are cut from premium 360 GSM fabric: structure, comfort and style
            in one clean fit.
          </Reveal>
        </div>
        <div className="weight">
          <ol className="weight__list">
            {weights.map((w) => (
              <li key={w.gsm}>
                <span className="weight__n">{w.gsm}</span>
                <span className="mono ta-r">
                  {w.label[0]}
                  {w.label[1] && (
                    <>
                      <br />
                      <span className="dim">{w.label[1]}</span>
                    </>
                  )}
                </span>
              </li>
            ))}
            <li className="weight__hero">
              <span className="weight__n">
                360<sup className="mono">GSM</sup>
              </span>
              <span className="mono ta-r">
                The Everyday Shorts
                <br />
                <span className="dim">Black · Heather grey · Charcoal · Navy</span>
              </span>
            </li>
          </ol>
          <figure className="weight__img">
            <Image
              src="/img/tank-white.webp"
              alt="Model in a white Everyday Tank and navy Everyday Shorts"
              fill
              sizes="(max-width: 900px) 100vw, 25vw"
            />
            <figcaption className="mono">
              <span>EVERYDAY_SHORTS.JPG</span>
              <span>₦20,000</span>
            </figcaption>
          </figure>
        </div>
      </div>
      <p className="mono dim fine">Typical fabric weights, for comparison.</p>
    </section>
  );
}

/* 03 · SIGNATURES (dark) ---------------------------------------------------- */
export function Signatures() {
  return (
    <section className="sec ink" id="signatures">
      <SectionHead n={3} label="Signatures" />
      <div className="sig__head">
        <Reveal as="h2" className="h2">
          Four signatures.
          <br />
          One club.
        </Reveal>
        <Link href="/shop" className="ulink mono">
          Shop all tees <Arrow />
        </Link>
      </div>
      <ol className="sig">
        {signatures.map((s, i) => (
          <Reveal as="li" key={s.n} className="sig__item" delay={i * 90}>
            <Link href={`/shop/${s.slug}`}>
              <figure>
                <Image src={s.img} alt={`${s.name} tee`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                <figcaption className="mono">{s.file}</figcaption>
              </figure>
              <span className="mono dim">{s.n}</span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <span className="mono sig__shop">
                Shop · ₦28,000 <Arrow />
              </span>
            </Link>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* Marquee --------------------------------------------------------------------- */
export function Marquee({ dark = false }: { dark?: boolean }) {
  const row = [...marquee, ...marquee];
  return (
    <div className={`marquee ${dark ? "ink" : "wine"}`} aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <span key={k}>
            {row.map((t, i) => (
              <span key={i} className="marquee__item">
                {i % 2 ? <em className="script">{t}</em> : t}
                <span className="marquee__dot">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* 07 · HQ ---------------------------------------------------------------------- */
export function HQ() {
  return (
    <section className="sec paper" id="hq">
      <SectionHead n={7} label="Eleventh HQ" />
      <div className="split split--top">
        <div>
          <Reveal as="h2" className="h2">
            Pull up
            <br />
            to HQ.
          </Reveal>
          <Reveal as="p" className="body-lg narrow" delay={100}>
            Try it on before you take it home. Every tee, tank, short and cap on the rail, in every size from M to 3XL.
          </Reveal>
          <address className="hq__addr mono">
            {site.address}
            <br />
            {site.area}
            <br />
            <span className="dim">
              {site.coords.lat} · {site.coords.lng}
            </span>
          </address>
          <a className="ulink mono" href={site.maps} target="_blank" rel="noreferrer">
            Get directions <Arrow />
          </a>
        </div>
        <div>
          <ul className="rows">
            {prices.map((p) => (
              <li key={p.label}>
                <span className="mono">
                  {p.label}
                  <br />
                  <span className="dim">{p.note}</span>
                </span>
                <span className="rows__n">
                  <small className="mono">₦</small>
                  {p.value}
                  <small className="mono">,000</small>
                </span>
              </li>
            ))}
          </ul>
          <p className="rows__foot mono">
            <span>Prices per piece</span>
            <span>All prices in naira</span>
          </p>
        </div>
      </div>
      <Reveal className="hq__video">
        <video
          muted
          loop
          playsInline
          autoPlay
          preload="none"
          poster="/video/store-poster.webp"
          aria-label="Walk-through of the Eleventh store"
        >
          <source src="/video/store.mp4" type="video/mp4" />
        </video>
        <p className="bleed__cap mono">
          <span>The rail is there. You just have to pull up.</span>
          <span className="hide-sm">ELEVENTH_HQ.MP4</span>
        </p>
      </Reveal>
    </section>
  );
}

/* 09 · CONTACT + footer ------------------------------------------------------------ */
export function Contact() {
  return (
    <section className="sec ink contact" id="contact">
      <SectionHead n={9} label="Contact" right="23:00 · The eleventh hour" />
      <div className="contact__body">
        <Reveal as="h2" className="contact__title">
          Pull up, or slide
          <br />
          in the <span className="script">DMs.</span>
        </Reveal>
        <Reveal as="p" className="body-lg narrow" delay={100}>
          Tell us the piece, the colour and your size. We’ll sort the rest.
        </Reveal>
        <div className="contact__ctas">
          <a className="cta" href={site.dm} target="_blank" rel="noreferrer">
            <span>DM @{site.handle}</span>
            <Arrow />
          </a>
          <Link className="cta cta--ghost" href="/shop">
            <span>Shop online</span>
            <Arrow />
          </Link>
        </div>
        <p className="mono dim">Sizes M to 3XL. Order online and pick up free at HQ, or ask us about delivery.</p>
      </div>
    </section>
  );
}
