/* ==========================================================================
   Catalogue. Prices, sizes and copy come from the brand's own posts.
   Add a product by adding an entry here: the shop, product page, cart and
   checkout all read from this list.
   ========================================================================== */

export type Category = "tees" | "tanks" | "shorts" | "caps";

export type Colour = {
  name: string;
  hex: string;
  /** Optional second tone, drawn as a split swatch (caps). */
  hex2?: string;
  /** Image that shows this colour, if there is one. */
  img?: string;
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  kind: string;
  price: number;
  colours: Colour[];
  sizes: string[];
  images: { src: string; alt: string }[];
  blurb: string;
  details: string[];
};

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "tees", label: "Tees" },
  { id: "tanks", label: "Tanks" },
  { id: "shorts", label: "Shorts" },
  { id: "caps", label: "Caps" },
];

export const SIZES = ["M", "L", "XL", "2XL", "3XL"];
export const ONE_SIZE = ["One size"];

const TEE_DETAILS = ["Heavyweight cotton jersey", "Boxy fit with dropped shoulders", "Ribbed crew neck", "Available in M to 3XL"];

export const products: Product[] = [
  {
    slug: "hustle-culture-tee",
    name: "Hustle Culture Tee",
    category: "tees",
    kind: "Heavyweight tee",
    price: 28000,
    colours: [
      {
        name: "Black",
        hex: "#111111",
        img: "/img/tee-hustle-culture-black.webp",
      },
      {
        name: "Wine",
        hex: "#7a1d26",
        img: "/img/campaign-for-the-culture.webp",
      },
      { name: "Sage", hex: "#7f8a68", img: "/img/lookbook-grid.webp" },
    ],
    sizes: SIZES,
    images: [
      {
        src: "/img/tee-hustle-culture-black.webp",
        alt: "Black Hustle Culture tee, back print",
      },
      {
        src: "/img/campaign-for-the-culture.webp",
        alt: "Model holding the wine Hustle Culture tee and the navy Eleventh tee",
      },
      {
        src: "/img/lookbook-grid.webp",
        alt: "Lookbook grid with Hustle Culture tees in sage and wine",
      },
    ],
    blurb:
      "“The streets don’t wait, the game moves fast. Only the hungry make it last.” Hustle Culture printed big across the back, a quiet script up front.",
    details: [...TEE_DETAILS, "Large back print with script overlay"],
  },
  {
    slug: "for-the-culture-tee",
    name: "For The Culture Tee",
    category: "tees",
    kind: "Heavyweight tee",
    price: 28000,
    colours: [{ name: "Black", hex: "#111111" }],
    sizes: SIZES,
    images: [
      {
        src: "/img/tee-for-the-culture-black.webp",
        alt: "Black For The Culture tee with script on the chest",
      },
      {
        src: "/img/campaign-for-the-culture.webp",
        alt: "Model wearing the For The Culture tee",
      },
    ],
    blurb: "One line of script across the chest. For the ones who build it, not just wear it.",
    details: [...TEE_DETAILS, "Fine script print on the chest"],
  },
  {
    slug: "hustlers-club-tee",
    name: "The Hustlers Club Tee",
    category: "tees",
    kind: "Heavyweight tee",
    price: 28000,
    colours: [{ name: "Forest green", hex: "#1f3d2e" }],
    sizes: SIZES,
    images: [
      {
        src: "/img/tee-hustlers-club-green.webp",
        alt: "Forest green The Hustlers Club tee, front",
      },
      {
        src: "/img/tee-hustlers-club-green-back.webp",
        alt: "Forest green The Hustlers Club tee, back print",
      },
    ],
    blurb: "“Grind never stops” on the chest. “Think sharp, move smart.™” and the club crest across the back.",
    details: [...TEE_DETAILS, "Front and back print in cream"],
  },
  {
    slug: "elvnth-clothing-tee",
    name: "Elvnth Clothing Tee",
    category: "tees",
    kind: "Heavyweight tee",
    price: 28000,
    colours: [{ name: "White", hex: "#f4f2ee" }],
    sizes: SIZES,
    images: [
      {
        src: "/img/tee-elvnth-clothing-white.webp",
        alt: "White Elvnth Clothing tee with wine back print",
      },
      {
        src: "/img/tee-signature-white.webp",
        alt: "White Elvnth Clothing tee, front signature",
      },
    ],
    blurb: "9.0945° N, 7.4428° E. Abuja’s coordinates and the full Eleventh manifesto in wine on the back.",
    details: [...TEE_DETAILS, "Wine signature print, front and back"],
  },
  {
    slug: "hustlers-club-script-tee",
    name: "Hustlers Club Script Tee",
    category: "tees",
    kind: "Heavyweight tee",
    price: 28000,
    colours: [
      { name: "Black", hex: "#111111", img: "/img/detail-hustlers-club.webp" },
      {
        name: "Washed charcoal",
        hex: "#3a3b3f",
        img: "/img/rack-four-tees.webp",
      },
      { name: "Wine", hex: "#6b1c22", img: "/img/rack-model.webp" },
    ],
    sizes: SIZES,
    images: [
      {
        src: "/img/detail-hustlers-club.webp",
        alt: "Black tees with Hustlers Club script on hangers",
      },
      {
        src: "/img/rack-model.webp",
        alt: "Model showing the Hustlers Club Script Tee on the rail",
      },
      { src: "/img/rack-four-tees.webp", alt: "Four Eleventh tees on a rail" },
    ],
    blurb: "The Hustlers Club in white script on the chest. Clean enough for every day, loud enough to be known.",
    details: [...TEE_DETAILS, "White script print on the chest"],
  },
  {
    slug: "everyday-tank",
    name: "The Everyday Tank",
    category: "tanks",
    kind: "Sleeveless tee",
    price: 25000,
    colours: [
      { name: "Wine", hex: "#6b1c22", img: "/img/tank-wine.webp" },
      { name: "Black", hex: "#111111", img: "/img/tank-black.webp" },
      { name: "White", hex: "#f4f2ee", img: "/img/tank-white.webp" },
    ],
    sizes: SIZES,
    images: [
      {
        src: "/img/tank-wine.webp",
        alt: "Model wearing the wine Everyday Tank",
      },
      {
        src: "/img/tank-wine-walk.webp",
        alt: "Wine Everyday Tank with stone trousers",
      },
      { src: "/img/tank-black.webp", alt: "Black Everyday Tank" },
      { src: "/img/tank-white.webp", alt: "White Everyday Tank" },
      { src: "/img/tank-white-back.webp", alt: "White Everyday Tank, back" },
    ],
    blurb: "Easy fit. Clean finish. No unnecessary details.",
    details: ["Heavyweight cotton jersey", "Relaxed sleeveless cut", "Small Eleventh Clothing chest logo", "Available in M to 3XL"],
  },
  {
    slug: "everyday-shorts",
    name: "The Everyday Shorts",
    category: "shorts",
    kind: "360 GSM shorts",
    price: 20000,
    colours: [
      { name: "Black", hex: "#111111", img: "/img/tank-black.webp" },
      { name: "Heather grey", hex: "#b9b9b9" },
      { name: "Charcoal", hex: "#4a4a4a" },
      { name: "Navy blue", hex: "#1c2540", img: "/img/tank-white.webp" },
    ],
    sizes: SIZES,
    images: [
      {
        src: "/img/shorts-everyday.webp",
        alt: "Everyday Shorts in black, heather grey, charcoal and navy",
      },
      {
        src: "/img/tank-white.webp",
        alt: "Navy Everyday Shorts worn with the white tank",
      },
      {
        src: "/img/tank-black.webp",
        alt: "Black Everyday Shorts worn with the black tank",
      },
    ],
    blurb:
      "Heavyweight comfort. Clean fit. Built for everyday wear. Crafted from premium 360 GSM fabric for the perfect balance of structure, comfort and style.",
    details: ["Premium 360 GSM fabric", "Elastic waist with drawcord", "Side pockets", "Available in M to 3XL"],
  },
  {
    slug: "two-tone-cap",
    name: "Two-Tone Cap",
    category: "caps",
    kind: "Washed cotton cap",
    price: 20000,
    colours: [
      {
        name: "Wine / Stone",
        hex: "#6b1c22",
        hex2: "#d9d3c7",
        img: "/img/cap-wine-stone.webp",
      },
      {
        name: "Stone / Forest",
        hex: "#d9d3c7",
        hex2: "#1f3d2e",
        img: "/img/cap-stone-forest.webp",
      },
      {
        name: "Black / Stone",
        hex: "#111111",
        hex2: "#d9d3c7",
        img: "/img/cap-black-stone.webp",
      },
      {
        name: "Charcoal / Navy",
        hex: "#4a4a4a",
        hex2: "#1c2c4c",
        img: "/img/cap-charcoal-navy.webp",
      },
      {
        name: "Cloud / Navy",
        hex: "#e8e6e1",
        hex2: "#1c2c4c",
        img: "/img/cap-cloud-navy.webp",
      },
    ],
    sizes: ONE_SIZE,
    images: [
      { src: "/img/caps-all.webp", alt: "Two-Tone Caps in five colourways" },
      { src: "/img/cap-wine-stone.webp", alt: "Wine and stone cap" },
      { src: "/img/cap-stone-forest.webp", alt: "Stone and forest cap" },
      { src: "/img/cap-black-stone.webp", alt: "Black and stone cap" },
      { src: "/img/cap-charcoal-navy.webp", alt: "Charcoal and navy cap" },
      { src: "/img/cap-cloud-navy.webp", alt: "Cloud and navy cap" },
    ],
    blurb: "Available in all 5 colourways. Pick your favourite and complete your fit.",
    details: ["Washed cotton twill", "Contrast brim", "Adjustable strap at the back", "One size"],
  },
];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

/** Image to show for a product in a given colour. */
export const imageFor = (p: Product, colour?: string) => p.colours.find((c) => c.name === colour)?.img ?? p.images[0].src;
