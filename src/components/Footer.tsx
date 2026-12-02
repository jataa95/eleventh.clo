import Link from "next/link";
import { site, nav } from "@/content/site";
import { AbujaClock } from "./ui";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__cols mono">
        <div>
          <span className="dim">Eleventh HQ</span>
          <br />
          {site.address}
          <br />
          {site.area}
        </div>
        <div>
          <span className="dim">Abuja · </span>
          <AbujaClock />
          <br />
          {site.coords.lat} · {site.coords.lng}
        </div>
        <ul>
          {nav.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <ul>
          <li>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </li>
          <li>
            <Link href="/saved">Saved items</Link>
          </li>
          <li>
            <Link href="/checkout">Checkout</Link>
          </li>
          <li>
            <a href={site.dm} target="_blank" rel="noreferrer">
              Send a DM
            </a>
          </li>
        </ul>
      </div>
      <p className="footer__motto">
        <span className="script">Grind never stops.</span>
      </p>
      <Logo className="footer__word" />
      <div className="footer__base mono">
        <span>Eleventh Clothing · Since {site.est}</span>
        <span>{site.club}</span>
        <span>{site.tagline}</span>
        <span>
          Built by{" "}
          <a href="https://ojdzn.vercel.app" target="_blank" rel="noopener" className="footer__credit">
            oj.dzn ↗
          </a>
        </span>
      </div>
    </footer>
  );
}
