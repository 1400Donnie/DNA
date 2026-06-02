export type ProductCategory = "silver" | "moissanite" | "watches" | "more" | "14k-gold";

export type MoissaniteNavGroup =
  | "chains"
  | "silver-earrings"
  | "gold-earrings"
  | "silver-rings";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  tagline: string;
  description: string;
  details: string[];
  materials: string[];
  images: { src: string; alt: string }[];
  featured?: boolean;
  badges?: ("New" | "Limited" | "Bestseller")[];
  lengthOptions?: string[];
  lengthPrices?: Record<string, number>;
  optionsLabel?: string;
  moissaniteGroup?: MoissaniteNavGroup;
};

export const MOISSANITE_NAV_LINKS: {
  group: MoissaniteNavGroup;
  label: string;
}[] = [
  { group: "chains", label: "Moissanite Chains" },
  { group: "silver-earrings", label: "925 Silver Earrings" },
  { group: "gold-earrings", label: "14K Gold Moissanite Earrings" },
  { group: "silver-rings", label: "925 Silver Moissanite Rings" },
];

export const CATEGORIES: {
  key: ProductCategory;
  title: string;
  subtitle: string;
}[] = [
  {
    key: "silver",
    title: "925 Silver",
    subtitle: "Essential silhouettes in sterling silver.",
  },
  {
    key: "moissanite",
    title: "Moissanite",
    subtitle: "High-fire brilliance, meticulously set.",
  },
  {
    key: "14k-gold",
    title: "14K Gold",
    subtitle: "Classic gold pieces with a refined finish.",
  },
  {
    key: "watches",
    title: "New & Used Luxury Watches",
    subtitle: "Curated timepieces—new and pre-owned.",
  },
  {
    key: "more",
    title: "Custom G-Shocks",
    subtitle: "Custom-built and curated Casio G-Shock timepieces.",
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: "925-sterling-silver-franco-chain-18",
    name: "925 Sterling Silver 2mm Solid Franco Square Box Chain",
    category: "silver",
    price: 30,
    tagline: "Polished 2mm Franco weave in solid sterling silver.",
    description:
      "A 925 sterling silver Franco square box chain with a tight, reflective weave and lobster clasp. Available in 18\", 20\", and 22\" lengths.",
    details: [
      '18" — $30 · 20" — $34.99 · 22" — $37.99',
      "Weight (lbs.): 0.3",
      "2mm solid Franco square box links",
      "925 sterling silver",
      "Lobster clasp",
    ],
    lengthOptions: ['18"', '20"', '22"'],
    lengthPrices: { '20"': 34.99, '22"': 37.99 },
    materials: ["925 Sterling Silver"],
    images: [
      {
        src: "/images/products/franco-chain-1.png",
        alt: "925 sterling silver Franco chain draped on white background",
      },
      {
        src: "/images/products/franco-chain-2.png",
        alt: "Close-up of 925 sterling silver Franco chain links and clasp",
      },
    ],
    featured: true,
    badges: ["New"],
  },
  {
    slug: "925-sterling-silver-figaro-chain-4mm",
    name: "Real Solid 925 Sterling Silver 4mm Thick Flat Figaro Link",
    category: "silver",
    price: 60,
    tagline: "Polished 4mm flat Figaro links in solid sterling silver.",
    description:
      "A real solid 925 sterling silver Figaro chain with flat 4mm links and a classic three-short, one-long pattern. Available in 18\", 20\", and 22\" lengths.",
    details: [
      '18" — $60 · 20" — $65 · 22" — $75',
      "4mm thick flat Figaro links",
      "Real solid 925 sterling silver",
      "Lobster clasp",
    ],
    lengthOptions: ['18"', '20"', '22"'],
    lengthPrices: { '20"': 65, '22"': 75 },
    materials: ["925 Sterling Silver"],
    images: [
      {
        src: "/images/products/figaro-chain-4mm.png",
        alt: "925 sterling silver 4mm flat Figaro link chain on white background",
      },
    ],
    featured: true,
    badges: ["New"],
  },
  {
    slug: "925-sterling-silver-miami-cuban-chain-4mm",
    name: "4mm Sterling Silver Miami Cuban Chain",
    category: "silver",
    price: 125,
    tagline: "Polished 4mm Miami Cuban links in solid sterling silver.",
    description:
      "A solid 925 sterling silver Miami Cuban chain with tight, flattened curb links and a high-polish finish. Available in 16\", 18\", 20\", and 24\" lengths.",
    details: [
      '16" — $125 · 18" — $140 · 20" — $155 · 24" — $175',
      "4mm Miami Cuban curb links",
      "925 sterling silver",
      "Lobster clasp",
    ],
    lengthOptions: ['16"', '18"', '20"', '24"'],
    lengthPrices: { '18"': 140, '20"': 155, '24"': 175 },
    materials: ["925 Sterling Silver"],
    images: [
      {
        src: "/images/products/miami-cuban-chain-4mm.png",
        alt: "4mm sterling silver Miami Cuban chain necklace on white background",
      },
    ],
    featured: true,
    badges: ["New"],
  },
  {
    slug: "925-sterling-silver-cable-chain",
    name: "925 Sterling Silver 1 mm Cable Chain Necklace",
    category: "silver",
    price: 19.99,
    tagline: "Fine 1mm cable links with a polished sterling finish.",
    description:
      "A delicate 925 sterling silver cable chain with uniform oval links and a spring ring clasp. Available in 18\" and 20\" lengths.",
    details: [
      '18" — $19.99 · 20" — $25',
      "1mm cable chain links",
      "925 sterling silver (S925)",
      "Spring ring clasp",
    ],
    lengthOptions: ['18"', '20"'],
    lengthPrices: { '20"': 25 },
    materials: ["925 Sterling Silver"],
    images: [
      {
        src: "/images/products/cable-chain-1.png",
        alt: "925 sterling silver 1mm cable chain necklace with spring ring clasp",
      },
    ],
    featured: true,
    badges: ["New"],
  },
  {
    slug: "moissanite-cushion-halo-stud-earrings-7-6mm",
    name: "Rhodium Plated 925 Sterling Silver Moissanite Cushion Halo 7.6mm Stud Earring",
    category: "moissanite",
    price: 49.99,
    tagline: "7.6mm cushion halo studs with 1ct moissanite in rhodium-plated sterling silver.",
    description:
      "These rhodium-plated 925 sterling silver cushion halo stud earrings measure 7.6mm and offer a refined blend of classic and modern design. The halo setting enhances the central stone’s brilliance, creating a luminous effect that complements any ensemble. Crafted for durability and elegance, these earrings make a graceful statement for everyday wear or special occasions.",
    details: [
      "Metal: 925 Sterling Silver",
      "Finish: Rhodium Plated",
      "Stones: 5mm × 2pcs 1ct Moissanite",
      "Dimensions: 7.6mm",
    ],
    materials: ["925 Sterling Silver", "Rhodium Plated", "Moissanite"],
    images: [
      {
        src: "/images/products/moissanite-cushion-halo-studs.png",
        alt: "Rhodium plated sterling silver moissanite cushion halo stud earrings",
      },
    ],
    featured: true,
    badges: ["New"],
    moissaniteGroup: "silver-earrings",
  },
  {
    slug: "moissanite-round-stud-earrings",
    name: "Rhodium Plated 925 Sterling Silver Moissanite Stone Round Earring",
    category: "moissanite",
    price: 69.99,
    tagline: "Marquise moissanite studs with a round-stone halo in rhodium-plated sterling silver.",
    description:
      "Our Sterling Rhodium Plated 925 Sterling Silver Moissanite Marquise Stone Round Earrings are a stunning and unique piece of jewelry that combines classic and modern design elements. These earrings are made from high-quality 925 sterling silver and feature a rhodium plating that gives them a bright and lustrous shine. The earrings feature a marquise-shaped design encrusted with sparkling moissanite stones—a lab-created alternative to diamonds that offers similar brilliance and fire. The marquise stones are surrounded by a halo of smaller round stones, creating a beautiful and distinctive design.",
    details: [
      "Dimensions: 6.8mm × 6.8mm",
      "Metal: 925 Sterling Silver",
      "Stone Weight: 0.24 ct / 0.10 ct / 0.01 ct",
      "Stone Count: 8 pcs / 2 pcs / 4 pcs",
      "Plating: Rhodium Plated",
      "Stone: Moissanite",
    ],
    materials: ["925 Sterling Silver", "Rhodium Plated", "Moissanite"],
    images: [
      {
        src: "/images/products/moissanite-round-stud-earrings.png",
        alt: "Rhodium plated sterling silver moissanite marquise halo stud earrings",
      },
    ],
    featured: true,
    badges: ["New"],
    moissaniteGroup: "silver-earrings",
  },
  {
    slug: "moissanite-miami-cuban-bracelet-10-2mm",
    name: "Rhodium Plated 925 Sterling Silver Moissanite Encrusted Miami Cuban Link 10.2mm Bracelet",
    category: "moissanite",
    price: 199.99,
    tagline: "Iced 10.2mm Miami Cuban bracelet in rhodium-plated sterling silver.",
    description:
      "A bold 10.2mm Miami Cuban link bracelet in rhodium-plated 925 sterling silver, fully encrusted with brilliant moissanite across every link and a pavé-set box clasp. High-impact sparkle with a secure latch—built to stand out day or night.",
    details: [
      "Metal: 925 Sterling Silver",
      "Finish: Rhodium Plated",
      "Stones: Moissanite (pavé-set throughout)",
      "Width: 10.2mm",
      "Style: Miami Cuban link with box clasp",
    ],
    materials: ["925 Sterling Silver", "Rhodium Plated", "Moissanite"],
    images: [
      {
        src: "/images/products/moissanite-miami-cuban-bracelet-10-2mm.png",
        alt: "Rhodium plated sterling silver moissanite encrusted Miami Cuban link bracelet",
      },
    ],
    featured: true,
    badges: ["New"],
    moissaniteGroup: "chains",
  },
  {
    slug: "moissanite-6mm-push-back-earrings",
    name: "925 Sterling Silver Moissanite 0.5 Carat 6mm Round Push Back Earring",
    category: "moissanite",
    price: 39.99,
    tagline: "0.5 ct moissanite studs in rhodium-plated 925 silver with push-back closure.",
    description:
      "The 925 Sterling Silver Moissanite 0.5 Carat 6mm Round Push Back Earring is a stunning piece of jewelry featuring a dazzling 0.5 carat round-cut moissanite stone. The earrings are made of 925 silver, which is a high-quality silver alloy that is 92.5% pure silver and 7.5% other metals. The center stone is a moissanite, which is a premium diamond alternative that offers exceptional brilliance and fire, making it a great choice for those seeking a beautiful and affordable alternative to diamonds. The earrings have a 6mm round shape and are secured with a push-back closure, making them easy to wear and comfortable for extended periods of time. These earrings are ideal for those looking to add a touch of sparkle to their everyday look or for special occasions. They are sure to be a cherished accessory for years to come.",
    details: [
      "Dimensions: 6mm",
      "Metal: 925 Sterling Silver",
      "Plating: Rhodium Plated",
      "Stone: Moissanite (0.5 ct round-cut, pair)",
    ],
    materials: ["925 Sterling Silver", "Rhodium Plated", "Moissanite"],
    images: [
      {
        src: "/images/products/moissanite-6mm-push-back-earrings.png",
        alt: "925 sterling silver 0.5 carat 6mm round moissanite push back stud earrings",
      },
    ],
    featured: true,
    badges: ["New"],
    moissaniteGroup: "silver-earrings",
  },
  {
    slug: "14k-gold-square-moissanite-screw-back-studs-3mm",
    name: "14 Karat Yellow Gold Square Moissanite Stud Screw Back Earring 3mm",
    category: "14k-gold",
    price: 69.99,
    tagline: "3mm square moissanite studs in 14K yellow gold with screw-back closure.",
    description:
      "Elevate your style with our 14 Karat Yellow Gold Square Moissanite Stud Screw Back Earring. Crafted with luxurious 14-karat gold and featuring a stunning square Moissanite stone, these earrings exude elegance and sophistication. The secure screw back design ensures both comfort and security. A must-have for any discerning jewelry lover.",
    details: [
      "Dimensions: 3mm",
      "Metal: 14 Karat Yellow Gold",
      "Backing: Screw Back",
      "Stone: Moissanite Stone",
    ],
    materials: ["14 Karat Yellow Gold", "Moissanite"],
    images: [
      {
        src: "/images/products/14k-gold-square-moissanite-studs-3mm.png",
        alt: "14 karat yellow gold square moissanite stud screw back earrings 3mm",
      },
    ],
    featured: true,
    badges: ["New"],
    moissaniteGroup: "gold-earrings",
  },
  {
    slug: "casio-gshock-stainless-steel",
    name: "Casio G-Shock Stainless Steel",
    category: "more",
    price: 199.99,
    tagline: "Brushed steel case and bracelet with a clean white dial.",
    description:
      "A Casio G-Shock in stainless steel with the iconic octagonal bezel, integrated bracelet, and analog-digital display. Rugged, refined, and ready to wear.",
    details: [
      "Stainless steel case and bracelet",
      "Analog + digital display",
      "WR 20BAR water resistance",
      "White dial with day/date",
    ],
    materials: ["Stainless Steel"],
    images: [
      {
        src: "/images/products/gshock.png",
        alt: "Casio G-Shock stainless steel watch",
      },
    ],
    featured: true,
    badges: ["New"],
  },
  {
    slug: "casio-gshock-black-face-stainless-steel",
    name: "Casio G-Shock Black Face Stainless Steel",
    category: "more",
    price: 199.99,
    tagline: "Brushed steel case and bracelet with a bold black dial.",
    description:
      "A Casio G-Shock mod in stainless steel with the iconic octagonal bezel, integrated bracelet, and analog-digital display on a black dial. Rugged, refined, and ready to wear.",
    details: [
      "Stainless steel case and bracelet",
      "Black analog + digital display",
      "WR 20BAR water resistance",
      "Octagonal bezel with integrated bracelet",
    ],
    materials: ["Stainless Steel"],
    images: [
      {
        src: "/images/products/gshock-black-face-front.png",
        alt: "Casio G-Shock black face stainless steel watch",
      },
    ],
    featured: true,
    badges: ["New"],
  },
  {
    slug: "casio-gshock-red-face-stainless-steel",
    name: "Casio G-Shock Red Face Stainless Steel",
    category: "more",
    price: 199.99,
    tagline: "Brushed steel case and bracelet with a bold red dial.",
    description:
      "A Casio G-Shock mod in stainless steel with the iconic octagonal bezel, integrated bracelet, and analog-digital display on a vibrant red dial. Rugged, refined, and ready to wear.",
    details: [
      "Stainless steel case and bracelet",
      "Red analog + digital display",
      "WR 20BAR water resistance",
      "Octagonal bezel with integrated bracelet",
    ],
    materials: ["Stainless Steel"],
    images: [
      {
        src: "/images/products/gshock-red-face.png",
        alt: "Casio G-Shock red face stainless steel watch",
      },
    ],
    featured: true,
    badges: ["New"],
  },
  {
    slug: "casio-gshock-grey-face-stainless-steel",
    name: "Casio G-Shock Grey Face Stainless Steel",
    category: "more",
    price: 199.99,
    tagline: "Brushed steel case and bracelet with a refined grey dial.",
    description:
      "A Casio G-Shock mod in stainless steel with the iconic octagonal bezel, integrated bracelet, and analog-digital display on a matte grey dial. Rugged, refined, and ready to wear.",
    details: [
      "Stainless steel case and bracelet",
      "Grey analog + digital display",
      "WR 20BAR water resistance",
      "Octagonal bezel with integrated bracelet",
    ],
    materials: ["Stainless Steel"],
    images: [
      {
        src: "/images/products/gshock-grey-face.png",
        alt: "Casio G-Shock grey face stainless steel watch",
      },
    ],
    featured: true,
    badges: ["New"],
  },
  {
    slug: "casio-gshock-black-white-face-stainless-steel",
    name: "Casio G-Shock Black & White Face Stainless Steel",
    category: "more",
    price: 199.99,
    tagline: "Brushed steel case and bracelet with a black dial and white accents.",
    description:
      "A Casio G-Shock mod in stainless steel with the iconic octagonal bezel, integrated bracelet, and analog-digital display. Matte black dial with high-contrast white hands and markers.",
    details: [
      "Stainless steel case and bracelet",
      "Black dial with white analog hands and markers",
      "Analog + digital display",
      "WR 20BAR water resistance",
    ],
    materials: ["Stainless Steel"],
    images: [
      {
        src: "/images/products/gshock-black-white-face.png",
        alt: "Casio G-Shock black and white face stainless steel watch",
      },
    ],
    featured: true,
    badges: ["New"],
  },
  {
    slug: "casio-gshock-gold-face-stainless-steel",
    name: "Casio G-Shock Gold Face Stainless Steel",
    category: "more",
    price: 215,
    tagline: "Brushed steel case and bracelet with a metallic gold dial.",
    description:
      "A Casio G-Shock mod in stainless steel with the iconic octagonal bezel, integrated bracelet, and analog-digital display on a gold-toned dial. Rugged, refined, and ready to wear.",
    details: [
      "Stainless steel case and bracelet",
      "Gold-toned analog + digital display",
      "WR 20BAR water resistance",
      "Octagonal bezel with integrated bracelet",
    ],
    materials: ["Stainless Steel"],
    images: [
      {
        src: "/images/products/gshock-gold-face.png",
        alt: "Casio G-Shock gold face stainless steel watch",
      },
    ],
    featured: true,
    badges: ["New"],
  },
];

export function getCategoryTitle(key: ProductCategory) {
  return CATEGORIES.find((c) => c.key === key)?.title ?? key;
}

export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return PRODUCTS.filter((product) => {
    const categoryTitle = getCategoryTitle(product.category).toLowerCase();
    const moissaniteLabel = product.moissaniteGroup
      ? getMoissaniteNavLabel(product.moissaniteGroup).toLowerCase()
      : "";

    return (
      product.name.toLowerCase().includes(q) ||
      product.tagline.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      categoryTitle.includes(q) ||
      moissaniteLabel.includes(q) ||
      product.materials.some((material) =>
        material.toLowerCase().includes(q),
      ) ||
      product.details.some((detail) => detail.toLowerCase().includes(q))
    );
  });
}

export function getMoissaniteNavLabel(group: MoissaniteNavGroup) {
  return MOISSANITE_NAV_LINKS.find((link) => link.group === group)?.label ?? group;
}

export function getProductsByMoissaniteGroup(group: MoissaniteNavGroup) {
  return PRODUCTS.filter((p) => p.moissaniteGroup === group);
}

export function isMoissaniteNavGroup(value: string): value is MoissaniteNavGroup {
  return MOISSANITE_NAV_LINKS.some((link) => link.group === value);
}

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getLengthPrice(
  product: Product,
  length: string,
): number {
  return product.lengthPrices?.[length] ?? product.price;
}

/** Custom G-Shocks are built in-house; jewelry is ordered from suppliers (blind ship). */
export function getFulfillmentType(category: ProductCategory) {
  return category === "more" ? "made_to_order" : "dropship";
}

export function formatPrice(value: number) {
  const hasCents = Math.round(value * 100) % 100 !== 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(value);
}
