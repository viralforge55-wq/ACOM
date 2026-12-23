export type ExplodedHotspot = {
  label: string;
  x: string;
  y: string;
};

export type ProductUseGalleryItem = {
  imageUrl: string;
  caption: string;
  detail: string;
};

export type DropshipLaunchProduct = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  priceInr: number;
  shippingInr: number;
  imageUrl: string;
  explodedImageUrl: string;
  explodedHotspots: ReadonlyArray<ExplodedHotspot>;
  useGallery: ReadonlyArray<ProductUseGalleryItem>;
  inTheBox: ReadonlyArray<string>;
  dimensions: string;
  weight: string;
  videoUrl?: string;
  shortDesc: string;
  powerSpec: string;
  bestFor: string;
  inStock: boolean;
};

/**
 * Curated 5-product launch catalog.
 * Selling prices are server-authoritative — NEVER trust client-supplied prices.
 * Real-world use gallery images, dimensions, weights, and descriptions are sourced
 * directly from the verified DeoDap & Unique Bazar product pages (23 Dec 2026).
 */
export const DROPSHIP_LAUNCH_CATALOG: ReadonlyArray<DropshipLaunchProduct> = [
  {
    slug: "electric-neck-pulse-massager-3in1",
    title: "Portable USB Neck Massager — Electric EMS Relief",
    subtitle: "8 modes · 19 levels",
    category: "Wellness & Posture",
    priceInr: 799,
    shippingInr: 60,
    imageUrl:
      "https://deodap.in/cdn/shop/files/01-Hero_8cc7343d-7fe7-4cb6-9531-7aaf33b6aa88.jpg?v=1797746524",
    explodedImageUrl: "/images/neck-massager-exploded.jpg",
    explodedHotspots: [
      { label: "LCD Control Pod", x: "50%", y: "18%" },
      { label: "Pulse PCB", x: "50%", y: "39%" },
      { label: "Battery & USB-C", x: "50%", y: "53%" },
      { label: "Rear Pod Shell", x: "50%", y: "66%" },
      { label: "Butterfly Gel Pad", x: "50%", y: "83%" },
    ],
    useGallery: [
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/03-How-To-Use_d0685dd7-a262-448c-937c-cf2f04c73d67.jpg?v=1797746524",
        caption: "How to Use",
        detail: "Clip the EMS pod onto the gel pad, place on skin, and tune 8 modes / 19 levels.",
      },
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/06-Realistic-Placement_b6644ce1-8699-4d25-828b-65a448dafaf4.jpg?v=1797746524",
        caption: "Multi-Zone Placement",
        detail: "Usable on neck, shoulders, back, arms, and legs in a lightweight 48 g body.",
      },
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/07-Lifestyle-Target-User_60aec0ec-a9d4-452d-b944-5162ff0c8219.jpg?v=1797746525",
        caption: "Everyday Desk Relief",
        detail: "Up to 8 hours of use on a single 2.5-hour USB charge.",
      },
    ],
    inTheBox: [
      "EMS digital control unit",
      "Conductive butterfly gel pad",
      "USB charging cable",
    ],
    dimensions: "16 × 8 × 2 cm",
    weight: "48 g",
    shortDesc:
      "USB-rechargeable EMS massager with 8 massage modes and 19 intensity levels, up to 8 hours of use on a 2.5-hour charge.",
    powerSpec: "USB Rechargeable",
    bestFor: "Neck, shoulders & back",
    inStock: true,
  },
  {
    slug: "steam-pet-grooming-brush-3in1",
    title: "3-in-1 Pet Steam Grooming Brush (USB Mist Spray)",
    subtitle: "Anti-static mist comb",
    category: "Pet Grooming",
    priceInr: 599,
    shippingInr: 60,
    imageUrl:
      "https://uniquebazar.co.in/cdn/shop/files/3-in-1-Pet-Steam-Brush-1771580761_8a6ae2c8-95ab-4d30-aa0e-5f8095bd77fd.jpg?v=1796919975",
    explodedImageUrl: "/images/pet-brush-exploded.jpg",
    explodedHotspots: [
      { label: "Silicone Bristles", x: "20%", y: "66%" },
      { label: "Mist Atomizer", x: "34%", y: "57%" },
      { label: "Water Tank", x: "49%", y: "48%" },
      { label: "USB-C PCB & Cell", x: "63%", y: "40%" },
      { label: "Loop Handle Body", x: "76%", y: "33%" },
      { label: "Mist Button", x: "88%", y: "26%" },
    ],
    useGallery: [
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/3-in-1-Pet-Steam-Brush1-1771580762_26215f22-fef9-4e0e-99ce-fd86e8bf531d.jpg?v=1796400126",
        caption: "Compact Size & Bristles",
        detail: "Rounded massage tips designed for gentle care on sensitive pet skin.",
      },
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/3-in-1-Pet-Steam-Brush2-1771580762_d0695437-e30f-4152-b9f4-f51143fea0c9.jpg?v=1796400126",
        caption: "Fine Mist & 360° Handle",
        detail: "Light mist softens knots and reduces static while rotating handle eases grip.",
      },
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/3-in-1-Pet-Steam-Brush3-1771580762_90a5afb6-cd54-452d-8f6d-62b5eed57eb7.jpg?v=1796400126",
        caption: "Gentle Daily Grooming",
        detail: "Removes loose hair calmly from cats and dogs without dry flyaway fur.",
      },
    ],
    inTheBox: [
      "3-in-1 steam grooming brush",
      "Built-in refillable water reservoir",
      "USB charging cable",
    ],
    dimensions: "Handheld ergonomic fit",
    weight: "Lightweight plastic",
    shortDesc:
      "Rechargeable misting pet brush with rounded massage tips that softens knots, reduces static, and collects loose fur cleanly.",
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
    shippingInr: 60,
    imageUrl:
      "https://deodap.in/cdn/shop/files/01_20Hero_be6948d0-6ad2-40eb-88e9-52314b2969fb.jpg?v=1797234128",
    explodedImageUrl: "/images/car-vacuum-exploded.jpg",
    explodedHotspots: [
      { label: "Suction Nozzle", x: "16%", y: "74%" },
      { label: "Dust Cup", x: "31%", y: "60%" },
      { label: "HEPA Filter", x: "47%", y: "48%" },
      { label: "Turbine & Motor", x: "61%", y: "36%" },
      { label: "Battery & USB-C", x: "73%", y: "52%" },
      { label: "Handle Shell", x: "83%", y: "28%" },
    ],
    useGallery: [
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/02_20Key_20Benefits_9abedb4d-54b9-4c29-8ba5-0e125e6f832b.jpg?v=1797234129",
        caption: "Car Seat & Crevice Cleaning",
        detail: "Clears crumbs and dust from seats, rails, and dashboard vents cordlessly.",
      },
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/03_20How_20to_20Use_8e5e4de0-2ecb-4fee-b4ed-99f7b4de8db8.jpg?v=1797234128",
        caption: "Nozzle Swap & Washable Cup",
        detail: "Detachable dust cup & filter rinse clean; rear port works as an air blower.",
      },
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/06_20Realistic_20Placement_f5cb1213-f49b-488a-bc46-c220dbc7b6a0.jpg?v=1797234128",
        caption: "Compact Storage",
        detail: "16 × 16 × 7 cm and 256 g — fits easily in a glovebox or desk drawer.",
      },
    ],
    inTheBox: [
      "Wireless handheld vacuum unit",
      "Washable HEPA filter + dust cup",
      "Flat nozzle, brush & blower attachments",
      "USB charging cable",
    ],
    dimensions: "16 × 16 × 7 cm",
    weight: "256 g",
    shortDesc:
      "3-in-1 cordless handheld vacuum with reverse air blower, washable dust cup & filter for cars, homes, and keyboards.",
    powerSpec: "Cordless USB",
    bestFor: "Car seats & keyboards",
    inStock: true,
  },
  {
    slug: "5-in-1-electric-spin-scrubber",
    title: "5-in-1 Rechargeable Electric Spin Scrubber Brush",
    subtitle: "5 brush heads",
    category: "Home Cleaning",
    priceInr: 999,
    shippingInr: 60,
    imageUrl:
      "https://deodap.in/cdn/shop/files/01_20Hero_bec31156-0356-4950-aab5-2dab641afc52.jpg?v=1797233214",
    explodedImageUrl: "/images/spin-scrubber-exploded.jpg",
    explodedHotspots: [
      { label: "Nylon Brush Head", x: "16%", y: "38%" },
      { label: "Yellow Sponge", x: "30%", y: "61%" },
      { label: "Polishing Pad", x: "48%", y: "72%" },
      { label: "Planetary Gearbox", x: "46%", y: "36%" },
      { label: "Copper Motor", x: "61%", y: "34%" },
      { label: "White T-Body", x: "80%", y: "52%" },
    ],
    useGallery: [
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/02_20Key_20Benefits_6f18f09b-b3fe-4b77-a50c-2af5df028454.jpg?v=1797233214",
        caption: "Swap Heads by Surface",
        detail: "5 brush and sponge attachments cover bathroom tiles, grout, tubs, and sinks.",
      },
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/03_20How_20to_20Use_3463061f-1188-4933-88e1-8bb9fbed719e.jpg?v=1797233215",
        caption: "Simple 3-Step Scrubbing",
        detail: "Snap a head on, press the grey power button, and let rotation lift grime.",
      },
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/06_20Realistic_20Placement_9e230625-e58f-44eb-89a2-cbcf591d5c4d.jpg?v=1797233215",
        caption: "Kitchen & Bathroom Fit",
        detail: "Compact 20 × 13 × 7 cm, 289 g white cordless grip stores neatly under sinks.",
      },
    ],
    inTheBox: [
      "Rechargeable spin scrubber handle",
      "5 interchangeable brush & pad heads",
      "USB charging cable",
    ],
    dimensions: "20 × 13 × 7 cm",
    weight: "289 g",
    shortDesc:
      "Rechargeable white cordless spin scrubber with 5 interchangeable brush and sponge heads for bathrooms, kitchens, and tiles.",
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
    shippingInr: 60,
    imageUrl:
      "https://deodap.in/cdn/shop/files/download_21ee0509-902c-4e85-beaa-af5bdf643b8e.jpg?v=1797515464",
    explodedImageUrl: "/images/steam-iron-exploded.jpg",
    explodedHotspots: [
      { label: "Gold Soleplate", x: "27%", y: "82%" },
      { label: "Heating Coil", x: "35%", y: "69%" },
      { label: "Green Lower Shell", x: "43%", y: "57%" },
      { label: "Tank & Pump PCB", x: "52%", y: "39%" },
      { label: "Swivel Handle", x: "67%", y: "22%" },
    ],
    useGallery: [
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/download_b2d201a0-ca27-4a03-801c-513e54116175.jpg?v=1797515464",
        caption: "Smooth Sleeves Quickly",
        detail: "Switches between wet steaming and dry ironing for cotton, silk, and daily wear.",
      },
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/download_3e805b6f-8f9e-45a6-a88c-bdf748410d01.jpg?v=1797515464",
        caption: "Pointed Tip Precision",
        detail: "Reaches collars, button plackets, and small corners effortlessly.",
      },
      {
        imageUrl:
          "https://deodap.in/cdn/shop/files/download_e060456d-cf83-4846-8dd6-0738e4259f13.jpg?v=1797515463",
        caption: "Compact Travel Finish",
        detail: "40ml visual tank in a 22 × 9 × 9 cm, 257 g travel-ready body.",
      },
    ],
    inTheBox: [
      "Portable 2-in-1 steam iron",
      "Integrated 40ml visual water tank",
      "Braided power cord",
    ],
    dimensions: "22 × 9 × 9 cm",
    weight: "257 g",
    shortDesc:
      "Compact 257 g 2-in-1 wet steam and dry iron with a 40ml transparent water tank and pointed soleplate for home and travel.",
    powerSpec: "Plug-in AC",
    bestFor: "Home & travel shirts",
    inStock: true,
  },
];
