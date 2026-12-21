export type DropshipLaunchProduct = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  priceInr: number;
  shippingInr: number;
  imageUrl: string;
  videoUrl?: string;
  shortDesc: string;
  powerSpec: string;
  bestFor: string;
  inStock: boolean;
};

/**
 * Initial high-margin DROPSHIP launch catalog (no backend VPS required).
 * Images and specs verified from Unique Bazar / DeoDap live listings (21 Dec 2026).
 * Selling prices are server-authoritative — NEVER trust client-supplied prices.
 * Add real demo MP4 / YouTube Shorts URLs to `videoUrl` once sample videos are shot.
 */
export const DROPSHIP_LAUNCH_CATALOG: ReadonlyArray<DropshipLaunchProduct> = [
  {
    slug: "electric-neck-pulse-massager-3in1",
    title: "Portable USB Neck Massager — Electric EMS Relief",
    subtitle: "8 modes · 19 levels",
    category: "Wellness & Posture",
    priceInr: 799,
    shippingInr: 0,
    imageUrl:
      "https://deodap.in/cdn/shop/files/01-Hero_8cc7343d-7fe7-4cb6-9531-7aaf33b6aa88.jpg?v=1797746524",
    shortDesc:
      "USB-rechargeable EMS cervical massager with 8 massage modes and 19 intensity levels for targeted neck relief.",
    powerSpec: "USB Rechargeable",
    bestFor: "Desk workers & travel",
    inStock: true,
  },
  {
    slug: "steam-pet-grooming-brush-3in1",
    title: "3-in-1 Pet Steam Grooming Brush (USB Mist Spray)",
    subtitle: "Anti-static mist comb",
    category: "Pet Grooming",
    priceInr: 599,
    shippingInr: 0,
    imageUrl:
      "https://uniquebazar.co.in/cdn/shop/files/3-in-1-Pet-Steam-Brush-1771580761_8a6ae2c8-95ab-4d30-aa0e-5f8095bd77fd.jpg?v=1796919975",
    shortDesc:
      "Stainless steel comb teeth with massage tips and built-in mist spray to soften knots and reduce shedding.",
    powerSpec: "USB Rechargeable",
    bestFor: "Cats & dogs grooming",
    inStock: true,
  },
  {
    slug: "portable-mini-car-vacuum-cleaner",
    title: "3-in-1 Wireless Portable Mini Car Vacuum Cleaner",
    subtitle: "Suction + air blower",
    category: "Car & Travel",
    priceInr: 899,
    shippingInr: 0,
    imageUrl:
      "https://deodap.in/cdn/shop/files/01_20Hero_be6948d0-6ad2-40eb-88e9-52314b2969fb.jpg?v=1797234128",
    shortDesc:
      "Compact cordless handheld vacuum combining high-power suction with an air blower for cars, homes, and keyboards.",
    powerSpec: "Cordless USB",
    bestFor: "Car seats & desks",
    inStock: true,
  },
  {
    slug: "5-in-1-electric-spin-scrubber",
    title: "5-in-1 Rechargeable Electric Spin Scrubber Brush",
    subtitle: "5 brush heads",
    category: "Home Cleaning",
    priceInr: 999,
    shippingInr: 0,
    imageUrl:
      "https://deodap.in/cdn/shop/files/01_20Hero_bec31156-0356-4950-aab5-2dab641afc52.jpg?v=1797233214",
    shortDesc:
      "Cordless handheld spin scrubber with 5 interchangeable brush and sponge heads for bathrooms, tiles, and sinks.",
    powerSpec: "Cordless USB",
    bestFor: "Kitchen & bath tiles",
    inStock: true,
  },
  {
    slug: "portable-2in1-steam-iron-garment-steamer",
    title: "Portable 2-in-1 Travel Steam Iron & Garment Steamer",
    subtitle: "Wet steam + dry iron",
    category: "Home Utility",
    priceInr: 1199,
    shippingInr: 0,
    imageUrl:
      "https://deodap.in/cdn/shop/files/download_21ee0509-902c-4e85-beaa-af5bdf643b8e.jpg?v=1797515464",
    shortDesc:
      "Fast heat-up travel steamer with a 40ml visual water tank in a compact 257g body for crisp clothes anywhere.",
    powerSpec: "Plug-in AC",
    bestFor: "Home & travel shirts",
    inStock: true,
  },
];
