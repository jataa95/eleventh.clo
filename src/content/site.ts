/* ==========================================================================
   Eleventh Clothing: every word, price and image on the site lives here.
   ========================================================================== */

export const site = {
  name: "Eleventh",
  full: "Eleventh Clothing",
  club: "The Hustler’s Club",
  handle: "elevenths.clo",
  instagram: "https://www.instagram.com/elevenths.clo/",
  dm: "https://ig.me/m/elevenths.clo",
  shop: "https://eleventhclothing537.bumpa.shop",
  address: "1st Floor, Los Angeles Mall",
  area: "Jahi, Abuja",
  maps: "https://www.google.com/maps/search/?api=1&query=Los+Angeles+Mall+Jahi+Abuja",
  coords: { lat: "9.0945° N", lng: "7.4428° E" },
  est: "2024",
  sizes: "M — 3XL",
  tagline: "Think sharp, move smart.™",
  motto: "Grind never stops.",
  url: "https://eleventh.clo",
};

export const nav = [
  { label: "Shop", href: "/shop" },
  { label: "Lookbook", href: "/#day" },
  { label: "Caps", href: "/#caps" },
  { label: "Visit", href: "/#hq" },
];

/** Each section is an hour of the day: from the first alarm to the eleventh hour. */
export const hours = ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "23:00"];

export const heroFiles = [
  { label: "HUSTLE_CULTURE.JPG", src: "/img/tee-hustle-culture-black.webp" },
  { label: "FOR_THE_CULTURE.JPG", src: "/img/campaign-for-the-culture.webp" },
  { label: "THE_RACK.JPG", src: "/img/rack-four-tees.webp" },
];

export const signatures = [
  {
    n: "01",
    name: "Hustle Culture",
    slug: "hustle-culture-tee",
    file: "HUSTLE_CULTURE.JPG",
    img: "/img/tee-hustle-culture-black.webp",
    text: "The streets don’t wait, the game moves fast. Only the hungry make it last. Printed big across the back.",
  },
  {
    n: "02",
    name: "For The Culture",
    slug: "for-the-culture-tee",
    file: "FOR_THE_CULTURE.JPG",
    img: "/img/tee-for-the-culture-black.webp",
    text: "One quiet line of script on the chest. For the ones who build it, not just wear it.",
  },
  {
    n: "03",
    name: "The Hustlers Club",
    slug: "hustlers-club-tee",
    file: "HUSTLERS_CLUB.JPG",
    img: "/img/tee-hustlers-club-green-back.webp",
    text: "Grind never stops. Think sharp, move smart. The club crest, worn by the members.",
  },
  {
    n: "04",
    name: "Elvnth Clothing",
    slug: "elvnth-clothing-tee",
    file: "ELVNTH_CLOTHING.JPG",
    img: "/img/tee-elvnth-clothing-white.webp",
    text: "9.0945° N, 7.4428° E. Abuja on your back, built for the unstoppable.",
  },
];

export const day = [
  {
    time: "06:00",
    title: "First alarm",
    piece: "White Everyday Tank",
    price: 25,
    img: "/img/tank-white.webp",
    pos: "50% 30%",
  },
  {
    time: "09:30",
    title: "On the move",
    piece: "Black Everyday Tank",
    price: 25,
    img: "/img/tank-black.webp",
    pos: "50% 30%",
  },
  {
    time: "13:00",
    title: "Mid-day grind",
    piece: "Wine Everyday Tank",
    price: 25,
    img: "/img/tank-wine-walk.webp",
    pos: "50% 35%",
  },
  {
    time: "18:30",
    title: "Pick your fit",
    piece: "Hustlers Club Script Tee",
    price: 28,
    img: "/img/rack-model.webp",
    pos: "40% 35%",
  },
  {
    time: "23:00",
    title: "The eleventh hour",
    piece: "For The Culture Tee",
    price: 28,
    img: "/img/campaign-for-the-culture.webp",
    pos: "50% 30%",
  },
];

export const caps = [
  {
    name: "Wine / Stone",
    img: "/img/cap-wine-stone.webp",
    a: "#6b1c22",
    b: "#d9d3c7",
  },
  {
    name: "Stone / Forest",
    img: "/img/cap-stone-forest.webp",
    a: "#d9d3c7",
    b: "#1f3d2e",
  },
  {
    name: "Black / Stone",
    img: "/img/cap-black-stone.webp",
    a: "#111111",
    b: "#d9d3c7",
  },
  {
    name: "Charcoal / Navy",
    img: "/img/cap-charcoal-navy.webp",
    a: "#4a4a4a",
    b: "#1c2c4c",
  },
  {
    name: "Cloud / Navy",
    img: "/img/cap-cloud-navy.webp",
    a: "#e8e6e1",
    b: "#1c2c4c",
  },
];

/** Typical fabric weights, for comparison with the Everyday Shorts. */
export const weights = [
  { gsm: 140, label: ["A fast-fashion tee"] },
  { gsm: 180, label: ["A standard basic tee"] },
  { gsm: 240, label: ["A good heavyweight tee"] },
  { gsm: 300, label: ["Most sweat shorts"] },
];

export const prices = [
  { label: "Heavyweight tees", value: "28", note: "M — 3XL" },
  { label: "Everyday tanks", value: "25", note: "M — 3XL" },
  { label: "Everyday shorts", value: "20", note: "M — 3XL" },
  { label: "Two-tone caps", value: "20", note: "One size" },
];

export const numbers = [
  { value: 2024, label: "Established in Abuja", pad: false },
  { value: 360, label: "GSM in the Everyday Shorts", pad: false },
  { value: 5, label: "Sizes, M to 3XL", pad: false },
  { value: 0, label: "Days off from the grind", pad: false },
];

export const marquee = ["Grind never stops", "Think sharp, move smart™", "For the culture", "The Hustler’s Club", "Est. 2024 · Abuja"];
