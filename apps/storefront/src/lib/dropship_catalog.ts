export type DropshipLaunchProduct = {
  slug: string;
  title: string;
  category: string;
  priceInr: number;
  shippingInr: number;
  imageUrl: string;
  shortDesc: string;
  inStock: boolean;
};

/**
 * Initial high-margin DROPSHIP launch catalog (no backend VPS required).
 * Selling prices here are for display only; server routes re-read this exact
 * constant and NEVER trust client-supplied prices.
 */
export const DROPSHIP_LAUNCH_CATALOG: ReadonlyArray<DropshipLaunchProduct> = [
  {
    slug: "electric-neck-pulse-massager-3in1",
    title: "3-in-1 Electric Neck & Cervical Pulse Massager (USB)",
    category: "Wellness & Posture",
    priceInr: 799,
    shippingInr: 0,
    imageUrl: "https://m.media-amazon.com/images/I/51KbeBCcZ0L.jpg",
    shortDesc: "Rechargeable electric pulse neck relief massager. Free pan-India delivery.",
    inStock: true,
  },
  {
    slug: "steam-pet-grooming-brush-3in1",
    title: "3-in-1 Steam Pet Grooming & Spray Brush (USB)",
    category: "Pet Grooming",
    priceInr: 599,
    shippingInr: 0,
    imageUrl: "https://m.media-amazon.com/images/I/51RXzjrUmkL._SL1000_.jpg",
    shortDesc: "Gentle steam mist brush to detangle fur & reduce shedding. Free delivery.",
    inStock: true,
  },
  {
    slug: "portable-mini-car-vacuum-cleaner",
    title: "Portable Wireless Mini Car Vacuum Cleaner (3-in-1)",
    category: "Car & Travel",
    priceInr: 899,
    shippingInr: 0,
    imageUrl: "https://m.media-amazon.com/images/I/71et5aekQgL._SL1500_.jpg",
    shortDesc: "Cordless suction + blower vacuum for car seats, dash & keyboard.",
    inStock: true,
  },
];
