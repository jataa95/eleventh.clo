import { Hero } from "@/components/Hero";
import { Statement, Bleed, Weight, Signatures, Marquee, HQ, Contact } from "@/components/Sections";
import { Shop, Day, Caps, Numbers } from "@/components/Interactive";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip mono">
        Skip to content
      </a>
      <Hero />
      <main id="main">
        <Statement />
        <Bleed />
        <Weight />
        <Signatures />
        <Shop />
        <Marquee />
        <Day />
        <Caps />
        <HQ />
        <Numbers />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
