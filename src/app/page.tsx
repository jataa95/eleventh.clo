import { Hero } from "@/components/Hero";
import { Statement, Bleed, Weight, Featured, Marquee, HQ, Contact } from "@/components/Sections";
import { Day, Numbers } from "@/components/Interactive";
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
        <Featured />
        <Marquee />
        <Day />
        <HQ />
        <Numbers />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
