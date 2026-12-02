import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shop",
  description: "Heavyweight tees, Everyday tanks, 360 GSM shorts and two-tone caps from Eleventh Clothing, Abuja. Sizes M to 3XL.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <main className="page paper" id="main">
        <header className="page__head">
          <p className="mono">Shop · Everyday essentials</p>
          <h1 className="h2">
            The <span className="script">full</span> drop.
          </h1>
          <p className="body-lg narrow">Heavyweight tees, tanks, shorts and caps. Sizes M to 3XL. Free pick-up at Eleventh HQ, Abuja.</p>
        </header>
        <Catalogue />
      </main>
      <Footer />
    </>
  );
}
