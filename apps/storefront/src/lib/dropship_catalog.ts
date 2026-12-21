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
 * Images and specs verified from Unique Bazar / DeoDap live listings (21 Dec 2026).
 * Selling prices are server-authoritative — NEVER trust client-supplied prices.
 */
export const DROPSHIP_LAUNCH_CATALOG: ReadonlyArray<DropshipLaunchProduct> = [
  {
    slug: "electric-neck-pulse-massager-3in1",
    title: "Portable USB Neck Massager — Electric EMS Relief",
    category: "Wellness & Posture",
    priceInr: 799,
    shippingInr: 0,
    imageUrl:
      "https://deodap.in/cdn/shop/files/01-Hero_8cc7343d-7fe7-4cb6-9531-7aaf33b6aa88.jpg?v=1797746524",
    shortDesc:
      "USB-rechargeable EMS cervical massager with 8 modes and 19 intensity levels for targeted neck relief. Free pan-India delivery.",
    inStock: true,
  },
  {
    slug: "steam-pet-grooming-brush-3in1",
    title: "3-in-1 Pet Steam Grooming Brush (USB Mist Spray)",
    category: "Pet Grooming",
    priceInr: 599,
    shippingInr: 0,
    imageUrl:
      "https://uniquebazar.co.in/cdn/shop/files/3-in-1-Pet-Steam-Brush-1771580761_8a6ae2c8-95ab-4d30-aa0e-5f8095bd77fd.jpg?v=1796919975",
    shortDesc:
      "Stainless steel comb teeth with massage tips and built-in mist spray to soften knots and reduce static. Free pan-India delivery.",
    inStock: true,
  },
  {
    slug: "portable-mini-car-vacuum-cleaner",
    title: "3-in-1 Wireless Portable Mini Car Vacuum Cleaner",
    category: "Car & Travel",
    priceInr: 899,
    shippingInr: 0,
    imageUrl:
      "https://deodap.in/cdn/shop/files/01_20Hero_be6948d0-6ad2-40eb-88e9-52314b2969fb.jpg?v=1797234128",
    shortDesc:
      "Rechargeable handheld vacuum combining suction and air blower for car seats, dash, home, and keyboards. Free pan-India delivery.",
    inStock: true,
  },
  {
    slug: "5-in-1-electric-spin-scrubber",
    title: "5-in-1 Rechargeable Electric Spin Scrubber Brush",
    category: "Home Cleaning",
    priceInr: 999,
    shippingInr: 0,
    imageUrl:
      "https://deodap.in/cdn/shop/files/01_20Hero_bec31156-0356-4950-aab5-2dab641afc52.jpg?v=1797233214",
    shortDesc:
      "Cordless rechargeable handheld scrubber with 5 interchangeable brush and sponge heads for bathrooms, tiles, and sinks. Free delivery.",
    inStock: true,
  },
  {
    slug: "portable-2in1-steam-iron-garment-steamer",
    title: "Portable 2-in-1 Travel Steam Iron & Garment Steamer",
    category: "Home Utility",
    priceInr: 1199,
    shippingInr: 0,
    imageUrl:
      "https://deodap.in/cdn/shop/files/download_21ee0509-902c-4e85-beaa-af5bdf643b8e.jpg?v=1797515464",
    shortDesc:
      "2-in-1 wet steaming and dry ironing travel steamer with fast heat-up and 40ml visual tank in a compact 257g body. Free delivery.",
    inStock: true,
  },
];
