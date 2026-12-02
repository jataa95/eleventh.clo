import type { Metadata, Viewport } from "next";
import { Anton, Inter_Tight, Geist_Mono, Mrs_Saint_Delafield } from "next/font/google";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ShopChrome } from "@/components/shop/Chrome";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
const sans = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});
const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});
const script = Mrs_Saint_Delafield({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const title = "Eleventh Clothing: The Hustler’s Club, Abuja";
const description =
  "Heavyweight everyday essentials from Abuja. Tees, tanks, 360 GSM shorts and two-tone caps for the ones who keep grinding. Sizes M to 3XL. Visit HQ at Los Angeles Mall, Jahi.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s · Eleventh" },
  description,
  keywords: ["Eleventh Clothing", "elevenths.clo", "Hustlers Club", "streetwear Abuja", "heavyweight tees Nigeria", "Hustle Culture tee"],
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: "Eleventh Clothing",
    type: "website",
    locale: "en_NG",
    images: ["/img/campaign-for-the-culture.webp"],
  },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0d0d0c" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: site.full,
  alternateName: site.club,
  url: site.url,
  sameAs: [site.instagram, site.shop],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: "Jahi, Abuja",
    addressCountry: "NG",
  },
  priceRange: "₦20,000 – ₦28,000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        {/* Decide before first paint whether the homepage intro plays, so the hero text never flashes. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname==="/"&&!sessionStorage.getItem("eleventh-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <ShopChrome />
      </body>
    </html>
  );
}
