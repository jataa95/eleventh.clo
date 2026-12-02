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
  { label: "Featured", href: "/#featured" },
  { label: "Visit", href: "/#hq" },
];

/** Each section is an hour of the day: from the first alarm to the eleventh hour. */
export const hours = ["06:00", "08:00", "11:00", "14:00", "17:00", "20:00", "23:00"];

export const day = [
  {
    time: "06:00",
    title: "First alarm",
    piece: "White Everyday Tank",
    img: "/img/tank-white.webp",
    pos: "50% 30%",
  },
  {
    time: "09:30",
    title: "On the move",
    piece: "Black Everyday Tank",
    img: "/img/tank-black.webp",
    pos: "50% 30%",
  },
  {
    time: "13:00",
    title: "Mid-day grind",
    piece: "Wine Everyday Tank",
    img: "/img/tank-wine-walk.webp",
    pos: "50% 35%",
  },
  {
    time: "18:30",
    title: "Pick your fit",
    piece: "Hustlers Club Script Tee",
    img: "/img/rack-model.webp",
    pos: "40% 35%",
  },
  {
    time: "23:00",
    title: "The eleventh hour",
    piece: "For The Culture Tee",
    img: "/img/campaign-for-the-culture.webp",
    pos: "50% 30%",
  },
];

/** Typical fabric weights, for comparison with the Everyday Shorts. */
export const weights = [
  { gsm: 140, label: ["A fast-fashion tee"] },
  { gsm: 180, label: ["A standard basic tee"] },
  { gsm: 240, label: ["A good heavyweight tee"] },
  { gsm: 300, label: ["Most sweat shorts"] },
];

export const numbers = [
  { value: 2024, label: "Established in Abuja", pad: false },
  { value: 360, label: "GSM in the Everyday Shorts", pad: false },
  { value: 5, label: "Sizes, M to 3XL", pad: false },
  { value: 0, label: "Days off from the grind", pad: false },
];

export const marquee = ["Grind never stops", "Think sharp, move smart™", "For the culture", "The Hustler’s Club", "Est. 2024 · Abuja"];
