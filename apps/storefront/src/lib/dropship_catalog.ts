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
  problemSolved: string;
  benefits: ReadonlyArray<string>;
  howToUse: ReadonlyArray<string>;
  whoIsItFor: ReadonlyArray<string>;
  whySwitch: {
    manualWay: string;
    withProduct: string;
    savesLabel: string;
    whereItHelps: string;
  };
  careNote: string;
  powerSpec: string;
  bestFor: string;
  inStock: boolean;
};

/**
 * Curated 5-product launch catalog — 100% sourced from verified in-stock
 * Unique Bazar listings (24 Dec 2026).
 * Selling prices are server-authoritative — NEVER trust client-supplied prices.
 */
export const DROPSHIP_LAUNCH_CATALOG: ReadonlyArray<DropshipLaunchProduct> = [
  {
    slug: "electric-neck-pulse-massager-3in1",
    title: "EMS Mini Butterfly Massager — Digital Pulse Relief",
    subtitle: "8 modes · 19 levels",
    category: "Wellness & Posture",
    priceInr: 599,
    shippingInr: 60,
    imageUrl:
      "https://uniquebazar.co.in/cdn/shop/files/EMS-mini-massager-stick-1691907927_9f8d55d6-7d71-4618-8d66-b03efe99096d.jpg?v=1796919716&width=3840",
    explodedImageUrl: "/images/neck-massager-exploded.jpg",
    explodedHotspots: [
      { label: "Digital LED Pod", x: "50%", y: "19%" },
      { label: "Pulse PCB", x: "50%", y: "41%" },
      { label: "Li-Ion Battery & USB", x: "50%", y: "54%" },
      { label: "Rear Snap Shell", x: "50%", y: "66%" },
      { label: "Butterfly Gel Pad", x: "50%", y: "83%" },
    ],
    useGallery: [
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/EMS-mini-massager-stick1-1691907927_256273ff-d561-4f27-bd36-26ca63e0e85e.jpg?v=1796400391&width=3840",
        caption: "Targeted Relief",
        detail: "Wireless black-and-blue butterfly EMS pad delivers gentle pulses for sore muscles.",
      },
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/EMS-mini-massager-stick2-1691907928_9bd9f41b-258b-4498-8d19-52d7047dbb0c.jpg?v=1796400391&width=3840",
        caption: "Multi-Zone Placement",
        detail: "Stick on neck, shoulders, back, waist, arms, or legs for up to 15 minutes per session.",
      },
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/EMS-mini-massager-stick3-1691907928.jpg?v=1796400391&width=3840",
        caption: "Simple Controls",
        detail: "Press M for 8 modes and +/− for 19 intensity levels with LED readout.",
      },
    ],
    inTheBox: [
      "Circular digital EMS control pod",
      "Self-adhesive butterfly gel pad",
      "USB charging cable",
    ],
    dimensions: "Compact portable pad",
    weight: "Lightweight wearable",
    shortDesc:
      "Wireless stick-on butterfly EMS massager with 8 massage modes, 19 intensity levels, digital LED display, and USB charging.",
    problemSolved:
      "Sitting at a desk, driving, or working on your phone all day leaves your neck, shoulders, and lower back tight and sore. This palm-sized pad sends gentle electrical pulses directly to the tight spot — relaxing tired muscles in 15 minutes with no wires and no bulky machine.",
    benefits: [
      "Targets neck, shoulders, upper/lower back, arms & legs — wherever you stick it",
      "8 massage modes (kneading, tapping, pulsing) with 19 adjustable intensity levels",
      "Digital LED pod shows mode & level clearly; completely wireless & lightweight",
      "Rechargeable via USB — fits in a pocket, laptop bag, or office drawer",
    ],
    howToUse: [
      "Snap the black-and-blue digital pod onto the butterfly gel pad and peel the protective film.",
      "Press the gel pad firmly onto clean, dry skin on your neck, shoulder, or back.",
      "Press M to pick a mode and + / − to adjust intensity slowly. Runs up to 15 minutes per session.",
    ],
    whoIsItFor: ["Desk & IT Workers", "Long-Drive Commuters", "Daily Home Relaxation", "Travelers"],
    whySwitch: {
      manualWay: "Paying ₹500–₹1,000+ per spa visit, or awkwardly pressing sore neck muscles with your hands after work.",
      withProduct: "Stick it on in 10 seconds and relax your neck, shoulders, or back hands-free for 15 minutes while working or watching TV.",
      savesLabel: "No recurring massage bills — reuse daily on a USB charge",
      whereItHelps: "Office desk, sofa, bed & travel",
    },
    careNote:
      "Always apply to clean, dry skin so the adhesive stays sticky longer, and keep the plastic film after use. Not for use on pacemakers, open wounds, or during pregnancy.",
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
    problemSolved:
      "Dry brushing pulls at tangles, makes pet fur fly everywhere across your sofa, and scares sensitive cats and dogs. This 3-in-1 brush sprays a light cool mist while combing — calming your pet, loosening shedding hair, and keeping the loose fur trapped on the silicone teeth instead of your floor.",
    benefits: [
      "Fine cool mist softens knots and stops dry static flyaway hair",
      "Soft rounded silicone bristles massage skin gently without scratching",
      "Loose hair peels off the brush head in one quick swipe — easy cleanup",
      "360° rotating loop handle gives a comfortable grip during grooming",
    ],
    howToUse: [
      "Fill the built-in water tank with clean water (plain water is best).",
      "Press the mist button briefly to lightly dampen the fur before combing.",
      "Brush gently along the direction of fur growth, then peel off the collected hair pad.",
    ],
    whoIsItFor: ["Cat Owners", "Small & Medium Dogs", "Heavy-Shedding Breeds", "First-Time Pet Parents"],
    whySwitch: {
      manualWay: "Dry combing hurts knots, spreads loose fur across furniture, and means frequent vacuuming or paid grooming visits.",
      withProduct: "Gentle cool mist softens tangles first so loose hair lifts cleanly onto the silicone teeth in minutes with less mess.",
      savesLabel: "Cuts sofa fur cleanup & extends gaps between paid grooming",
      whereItHelps: "Living room, balcony & daily coat care",
    },
    careNote:
      "Use clean room-temperature water only and empty leftover water after use. Wipe silicone bristles dry before storing.",
    powerSpec: "USB Rechargeable",
    bestFor: "Cats & dogs grooming",
    inStock: true,
  },
  {
    slug: "9-in-1-electric-spin-scrubber-mop",
    title: "9-in-1 Extendable Electric Spin Scrubber Mop",
    subtitle: "2500 mAh · 9 heads",
    category: "Home Cleaning",
    priceInr: 1299,
    shippingInr: 60,
    imageUrl:
      "https://uniquebazar.co.in/cdn/shop/files/9-In-1-Spin-Scrubber-Cleaning--1749290179_eb15ded2-553d-4be0-a7e9-e45e7ee2c710.jpg?v=1796920025&width=3840",
    explodedImageUrl: "/images/spin-scrubber-9in1-exploded.jpg",
    explodedHotspots: [
      { label: "9 Brush & Pad Heads", x: "16%", y: "74%" },
      { label: "Drive Chuck & Seal", x: "25%", y: "67%" },
      { label: "Planetary Gearbox", x: "36%", y: "58%" },
      { label: "Copper DC Motor", x: "46%", y: "48%" },
      { label: "2500mAh Battery & BMS", x: "53%", y: "57%" },
      { label: "LED Indicator Panel", x: "48%", y: "39%" },
      { label: "Telescopic Steel Rod", x: "72%", y: "28%" },
    ],
    useGallery: [
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/9-In-1-Spin-Scrubber-Cleaning-1-1749290179_58ec586d-6887-4352-a09b-77ccb0b6e717.jpg?v=1796400075&width=3840",
        caption: "Clean Without Bending",
        detail: "Removable telescopic stainless-steel rod reaches floors, tubs, and high wall tiles.",
      },
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/9-In-1-Spin-Scrubber-Cleaning-2-1749290179_648ac85a-9f54-4504-a1fc-7b5e1615bbb2.jpg?v=1796400075&width=3840",
        caption: "9 Interchangeable Heads",
        detail: "Dome, flat, corner, sponge, scouring, and microfiber pads cover every room.",
      },
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/9-In-1-Spin-Scrubber-Cleaning-3-1749290179_4d040767-f036-4f0e-abbb-fe7802af3b2e.jpg?v=1796400075&width=3840",
        caption: "Up to 90 Min Runtime",
        detail: "2500 mAh rechargeable battery charges in 3–4 hours for 360° high-speed scrubbing.",
      },
    ],
    inTheBox: [
      "Cordless electric spin scrubber unit",
      "Extendable telescopic stainless rod",
      "9 interchangeable brush & pad heads",
      "Mesh storage bag & charging cable",
    ],
    dimensions: "Extendable telescopic handle",
    weight: "Cordless floor/wall mop",
    shortDesc:
      "Full-length rechargeable 9-in-1 spin scrubber mop with telescopic steel rod, LED battery indicator, 2500 mAh cell, and up to 90 min runtime.",
    problemSolved:
      "Hand-scrubbing bathroom tiles, floor grout, bathtubs, and greasy kitchen corners hurts your knees and back. This motorized scrubber spins at high speed with an extendable steel handle — so you stand upright while the rotating brush lifts soap scum and stains with almost zero effort.",
    benefits: [
      "Extendable telescopic stainless rod cleans floors, high walls & ceilings without bending",
      "9 snap-on heads included: dome, flat, corner, sponge, scouring & microfiber pads",
      "2500 mAh rechargeable battery delivers up to 90 minutes per 3–4 hr charge",
      "Built-in LED battery indicator shows remaining charge clearly while cleaning",
    ],
    howToUse: [
      "Choose the right brush or pad head for your surface and click it firmly onto the motor head.",
      "Attach the telescopic rod if cleaning floors, tubs, or high tiles — or use handheld for sinks.",
      "Wet the surface with mild soap, press power, and guide slowly without pressing hard.",
    ],
    whoIsItFor: ["Bathroom & Tile Cleaning", "Kitchen Stovetops & Sinks", "Senior-Friendly No-Bend Cleaning", "Car Wheels & Windows"],
    whySwitch: {
      manualWay: "Kneeling down and scrubbing hard tiles, grout, and soap scum by hand leaves wrists, knees, and lower back exhausted.",
      withProduct: "Stand upright while the motorized 9-head scrubber rotates at high speed — reaching floor corners, high wall tiles & bathtubs.",
      savesLabel: "Replaces tiring hand-scrubbing with effortless upright power",
      whereItHelps: "Bathroom floors, wall tiles, kitchen sink & tubs",
    },
    careNote:
      "Rinse brush heads clean after use and let them air dry. Avoid submerging the motorized handle body directly in water.",
    powerSpec: "2500 mAh Rechargeable",
    bestFor: "Bathrooms, tiles & grout",
    inStock: true,
  },
  {
    slug: "h2o-usb-cool-mist-humidifier",
    title: "H2O USB Cool Mist Humidifier (LED Night Light)",
    subtitle: "<30 dB · Auto shut-off",
    category: "Home Utility",
    priceInr: 599,
    shippingInr: 60,
    imageUrl:
      "https://uniquebazar.co.in/cdn/shop/files/H2O-Humidifier-1702386049_4148c046-d1eb-42ff-a0f5-9f1fdc33fd73.jpg?v=1796919962&width=3840",
    explodedImageUrl: "/images/h2o-humidifier-exploded.jpg",
    explodedHotspots: [
      { label: "Mist Cap & Button", x: "50%", y: "14%" },
      { label: "Ultrasonic Atomizer", x: "50%", y: "26%" },
      { label: "USB Control PCB", x: "49%", y: "39%" },
      { label: "LED Diffuser Ring", x: "50%", y: "52%" },
      { label: "Cotton Wick & Tube", x: "50%", y: "65%" },
      { label: "H2O Water Tank", x: "50%", y: "84%" },
    ],
    useGallery: [
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/H2O-Humidifier1-1702386050_2dedea22-99dd-4f2b-9a6f-ccb899b59000.jpg?v=1796400137&width=3840",
        caption: "Quick 4-Step Setup",
        detail: "Open lid, add water, insert USB cable, and press once to start fine cool mist.",
      },
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/H2O-Humidifier2-1702386050_b7089152-1789-4bd6-bf20-46d2a66cf8bf.jpg?v=1796400137&width=3840",
        caption: "Warm Atmosphere Light",
        detail: "Hold the single button for 3 seconds to toggle the soft colorful LED night lamp.",
      },
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/H2O-Humidifier3-1702386051_c80995a4-bc38-431a-a743-0edd1dcd2a99.jpg?v=1796400137&width=3840",
        caption: "2 Mist Modes",
        detail: "4-hour continuous or 6-hour interval spray with quiet <30 dB auto shut-off.",
      },
    ],
    inTheBox: [
      "H2O humidifier main unit",
      "Cotton wick & internal spring",
      "USB power cable",
    ],
    dimensions: "Compact cup-holder fit",
    weight: "Lightweight desktop unit",
    shortDesc:
      "Whisper-quiet (<30 dB) USB cool mist humidifier with 4h continuous / 6h interval modes, low-water auto shut-off, and colorful LED night light.",
    problemSolved:
      "Sleeping with the AC or fan on makes room air dry — causing dry throat, stuffy nose, and flaky skin by morning. This compact cup adds a gentle cool water mist into the air around your bed, work desk, or car cup-holder, while doubling as a soft glowing night lamp.",
    benefits: [
      "Adds soothing cool moisture to dry AC bedrooms, offices & cars — no heat or steam burns",
      "2 mist modes: 4-hour continuous spray or 6-hour interval spray with auto shut-off",
      "Whisper-quiet (<30 dB) — won't disturb sleep, calls, or studying",
      "One-button control: single press for mist, hold 3 sec for colorful LED night light",
    ],
    howToUse: [
      "Twist open the top lid and soak the cotton wick tube in water for 1–2 minutes (first use).",
      "Fill the cup with clean tap water, close the lid, and plug the USB cable into any charger, laptop, or car port.",
      "Press the button once for continuous mist, twice for interval mist, or hold 3 seconds for night light.",
    ],
    whoIsItFor: ["AC Bedroom Sleepers", "WFH / Office Desks", "Car Cup-Holders", "Dry Skin & Yoga Rooms"],
    whySwitch: {
      manualWay: "Dry AC air causes dry throat, irritated nose, and flaky skin — large room humidifiers cost ₹2,500–₹6,000+ and hog space.",
      withProduct: "Plug into any USB port to release quiet cool mist (<30 dB) right beside your bed, desk, or car cup-holder with a night lamp.",
      savesLabel: "Compact personal moisture at a fraction of big humidifier prices",
      whereItHelps: "AC bedroom, work desk, bedside table & car",
    },
    careNote:
      "Use clean water (or water-soluble essence only). Never pour thick oil-based perfumes into the tank — oils clog the cotton wick and stop the mist.",
    powerSpec: "USB Powered",
    bestFor: "Bedrooms, desks & cars",
    inStock: true,
  },
  {
    slug: "plug-in-led-mosquito-killer-lamp",
    title: "Plug-in Electronic LED Mosquito Killer Lamp",
    subtitle: "Chemical-free · Switch",
    category: "Home Utility",
    priceInr: 499,
    shippingInr: 60,
    imageUrl:
      "https://uniquebazar.co.in/cdn/shop/files/Plug-Mosquito-Killer-with-Swit-1792822153_b62fb352-9eca-4de5-9736-4ba2c79a179a.jpg?v=1796920021&width=3840",
    explodedImageUrl: "/images/mosquito-killer-exploded.jpg",
    explodedHotspots: [
      { label: "Front Protective Grille", x: "23%", y: "60%" },
      { label: "Power Switch Housing", x: "35%", y: "32%" },
      { label: "UV LED Lure PCB", x: "41%", y: "52%" },
      { label: "Quiet Suction Fan", x: "52%", y: "48%" },
      { label: "Inner Mesh Grid", x: "66%", y: "48%" },
      { label: "Rear Plug Housing", x: "81%", y: "35%" },
      { label: "Insect Tray", x: "70%", y: "74%" },
    ],
    useGallery: [
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/Plug-Mosquito-Killer-with-Swit1-1764582447_49435b67-17ac-441a-b237-420cd397d5eb.jpg?v=1796400080&width=3840",
        caption: "Direct Wall Plug-In",
        detail: "Zero messy wires — plug straight into any Indian wall socket and flip the front switch.",
      },
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/Plug-Mosquito-Killer-with-Swit2-1764582447_81577fd4-6552-41cf-acac-69fede340355.jpg?v=1796400080&width=3840",
        caption: "No Fumes or Chemicals",
        detail: "Soft UV LED attracts mosquitoes & flies silently — safe around family and pets.",
      },
      {
        imageUrl:
          "https://uniquebazar.co.in/cdn/shop/files/Plug-Mosquito-Killer-with-Swit3-1764582447_64126b9c-c81c-48d4-9862-d8be72b3367d.jpg?v=1796400080&width=3840",
        caption: "Compact Size & Tray",
        detail: "4.92 × 3.43 in profile doubles as a gentle night lamp with a detachable catch tray.",
      },
    ],
    inTheBox: [
      "Plug-in electronic mosquito killer lamp",
      "Detachable bottom insect collection tray",
    ],
    dimensions: "4.92 × 3.43 in",
    weight: "Lightweight plug-in unit",
    shortDesc:
      "Chemical-free wall plug-in UV LED mosquito trap with front power switch, silent fan, gentle night lamp, and detachable cleaning tray.",
    problemSolved:
      "Mosquito coils, mats, and liquid sprays fill your bedroom with strong fumes that bother kids, pets, and sleep. This compact wall plug-in uses soft UV light to lure mosquitoes and flies silently into a hidden collection tray — no smoke, no smell, no refill bottles to buy every month.",
    benefits: [
      "100% chemical-free — zero smoke, fumes, or harsh odor around family and pets",
      "Plugs straight into any Indian wall socket with a convenient front ON/OFF switch",
      "Soft violet UV light doubles as a gentle low-glare bedroom night lamp",
      "Detachable bottom catch tray twists off quickly for clean, hygienic disposal",
    ],
    howToUse: [
      "Plug directly into a wall socket inside your bedroom, living room, or kitchen.",
      "Switch it ON with room lights dimmed or off (UV light works best in low light).",
      "Every few days, switch OFF, unplug, twist off the bottom tray, and empty it cleanly.",
    ],
    whoIsItFor: ["Bedrooms & Kids' Rooms", "Pet-Friendly Homes", "Kitchens & Dining Areas", "Offices & Shops"],
    whySwitch: {
      manualWay: "Buying coils and liquid vaporizer refills every month (₹100–₹200/mo) fills rooms with smoke, strong fumes, and chemicals.",
      withProduct: "Plug directly into a wall socket — soft UV light silently traps mosquitoes inside a detachable tray with zero fumes or refills.",
      savesLabel: "Zero monthly refill spend & chemical-free bedroom sleep",
      whereItHelps: "Bedrooms, living rooms, kitchens & offices",
    },
    careNote:
      "Works best in dim/dark rooms away from open bright windows or strong ceiling fan airflow directly across it. Unplug before cleaning the tray.",
    powerSpec: "Direct AC Wall Plug",
    bestFor: "Bedrooms & living rooms",
    inStock: true,
  },
];
