/**
 * Central content store for the whole site.
 * Every page and component reads its text and images from here,
 * so content changes never require touching component code.
 *
 * Source: https://jean-manufacturer.com (IEC – Istanbul Export Center Ltd.)
 */

export const company = {
  name: "EIC",
  legalName: "IEC – Istanbul Export Center Ltd.",
  tagline: "Private Label Jeans Manufacturer in Turkey",
  motto: "Commitment, highest technology and craftsmanship",
  slogan: "Do it right the first time",
  description:
    "With over thirty years of experience, EIC is a one-stop private label jeans manufacturer in Istanbul. We produce men's, women's and children's denim — with your own label or ours.",
} as const;

export const contact = {
  address: "Kemer Mah. Kışla Cad. Devran Sok. No:1 Kat:3, Big World Center",
  city: "34230 Esenler / İstanbul / Türkiye",
  phone: "+90 212 551 34 44",
  phoneHref: "tel:+902125513444",
  fax: "+90 212 551 34 11",
  whatsapp: "+90 532 397 73 35",
  whatsappHref: "https://wa.me/905323977335",
  email: "info@jean-manufacturer.com",
  mapEmbed:
    "https://www.google.com/maps?q=Big+World+Center+Esenler+Istanbul&output=embed",
} as const;

export type NavItem = { label: string; href: string };

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Private Label", href: "/private-label" },
  { label: "Collections", href: "/collections" },
  { label: "Production", href: "/production" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  eyebrow: "Private label denim · Istanbul, Türkiye",
  title: "Private label jeans, made in Istanbul.",
  text: "From pattern to packing under one roof. We manufacture denim for fashion brands, retailers and wholesalers worldwide.",
  video: "/videos/denim-hero.mp4",
  poster: "/images/hero-poster.jpg",
};

export const stats = [
  { value: "30+", label: "Years of experience" },
  { value: "10,000", label: "Pieces per month" },
  { value: "600 m²", label: "Production area" },
  { value: "85", label: "Washing & drying machines" },
];

export type Service = {
  icon: IconName;
  title: string;
  text: string;
};

export type IconName =
  | "pattern"
  | "scissors"
  | "needle"
  | "thread"
  | "drop"
  | "box"
  | "tag"
  | "check"
  | "globe"
  | "spark"
  | "truck"
  | "chat";

export const services: Service[] = [
  {
    icon: "tag",
    title: "Private Label Production",
    text: "Your labels, patches, rivets, buttons and packaging — produced under your brand or ours.",
  },
  {
    icon: "pattern",
    title: "Pattern & Sampling",
    text: "We develop patterns from your tech pack, drawing or reference garment and deliver fit samples for approval.",
  },
  {
    icon: "drop",
    title: "Washing & Finishing",
    text: "Rinse, stone, enzyme, bleach, tint and hand-made distressing in our own washing & fashion unit.",
  },
  {
    icon: "box",
    title: "Bulk Production",
    text: "Cutting, sewing, embroidery, quality control and export-ready packing — all in our Istanbul plant.",
  },
];

export const whyUs = [
  {
    icon: "check" as IconName,
    title: "Zero-tolerance quality control",
    text: "Every piece is inspected at each stage before it leaves the factory.",
  },
  {
    icon: "spark" as IconName,
    title: "Latest technology",
    text: "30 special automatic machines and 85 automatic washing & drying machines.",
  },
  {
    icon: "globe" as IconName,
    title: "Export experience",
    text: "We manufacture fashion garments for several world brands.",
  },
  {
    icon: "truck" as IconName,
    title: "Stock jeans available",
    text: "Need goods fast? Ask about our ready-to-ship denim stock.",
  },
];

export type Collection = {
  slug: string;
  title: string;
  text: string;
  specs: string[];
  image: string;
};

export const collections: Collection[] = [
  {
    slug: "skinny",
    title: "Skinny & Super Skinny",
    text: "Body-hugging fits in high-stretch denim with clean or lightly faded washes.",
    specs: ["Stretch denim", "Mid / dark wash", "5-pocket"],
    image: "/images/gallery/7.jpeg",
  },
  {
    slug: "ripped",
    title: "Ripped & Distressed",
    text: "Knee rips, abrasions and repair details finished by hand in our washing unit.",
    specs: ["Hand distressing", "Destroy & repair", "Laser-ready"],
    image: "/images/gallery/2.jpeg",
  },
  {
    slug: "vintage",
    title: "Vintage & Tinted Washes",
    text: "Dirty, green-cast and tinted washes for a lived-in, heritage look.",
    specs: ["Tint & dye", "Stone wash", "Whiskers"],
    image: "/images/gallery/9.jpeg",
  },
  {
    slug: "black",
    title: "Black & Coloured Denim",
    text: "Jet-black, grey and coloured denim with wash-down or clean finishes.",
    specs: ["Black / grey", "Over-dye", "Clean finish"],
    image: "/images/gallery/10.jpeg",
  },
  {
    slug: "light",
    title: "Light & Bleach Washes",
    text: "Sky-blue and bleached tones with subtle abrasion — a summer best-seller.",
    specs: ["Bleach", "Enzyme", "Soft hand-feel"],
    image: "/images/gallery/11.jpeg",
  },
  {
    slug: "fashion",
    title: "Fashion Details",
    text: "Side stripes, tapes, zips and embroidery to make your line stand out.",
    specs: ["Side tape", "Embroidery", "Custom trims"],
    image: "/images/gallery/4.jpeg",
  },
  {
    slug: "shorts",
    title: "Cargo & Shorts",
    text: "Cargo shorts and jogger-waist styles in denim and woven fabrics.",
    specs: ["Cargo pockets", "Elastic waist", "Woven fabrics"],
    image: "/images/gallery/13.jpeg",
  },
  {
    slug: "denim-everything",
    title: "Shirts, Skirts & Jackets",
    text: "Beyond jeans: denim shirts, skirts and jackets for men, women and kids.",
    specs: ["Men", "Women", "Children"],
    image: "/images/gallery/15.jpeg",
  },
];

export const productGroups = [
  "Men's jeans",
  "Women's jeans",
  "Children's jeans",
  "Denim shirts",
  "Denim skirts",
  "Denim jackets",
  "Shorts & cargo",
];

export const processSteps = [
  {
    title: "Send your brief",
    text: "Share your tech pack, drawing or reference garment with fabric, wash, quantities per style, size split and target date.",
  },
  {
    title: "Pattern & sample",
    text: "Our pattern & sampling unit develops the fit. You approve cut, wash, trims and labels on the physical sample.",
  },
  {
    title: "Bulk production",
    text: "Cutting, sewing, embroidery and washing run in-house, matched to the approved sample with inline QC.",
  },
  {
    title: "Pack & ship",
    text: "Final inspection, private label packing, and export-ready shipment to your warehouse.",
  },
];

export type ProductionUnit = {
  id: string;
  icon: IconName;
  title: string;
  text: string;
  facts?: string[];
};

export const productionUnits: ProductionUnit[] = [
  {
    id: "pattern",
    icon: "pattern",
    title: "Pattern & Sampling",
    text: "Pattern makers turn your design into graded patterns and produce fit samples so every detail is confirmed before bulk.",
    facts: ["Tech pack & reference copy", "Size grading", "Fit & wash samples"],
  },
  {
    id: "cutting",
    icon: "scissors",
    title: "Cutting",
    text: "Fabric is relaxed, spread and cut with precision to minimise waste and keep shade consistency across the order.",
    facts: ["Shade sorting", "Precision cutting", "Bundle tracking"],
  },
  {
    id: "embroidery",
    icon: "thread",
    title: "Embroidery",
    text: "Logos, back-pocket designs and decorative stitching added in-house to personalise your private label line.",
    facts: ["Logo embroidery", "Pocket designs", "Patch application"],
  },
  {
    id: "sewing",
    icon: "needle",
    title: "Sewing",
    text: "An integrated denim & woven sewing line equipped with 30 special automatic machines.",
    facts: ["30 automatic machines", "Denim & woven", "Inline QC"],
  },
  {
    id: "washing",
    icon: "drop",
    title: "Washing & Fashion",
    text: "Our washing & fashion unit gives every jean its character — from rinse to heavy destroy.",
    facts: ["85 washing & drying machines", "Stone / enzyme / bleach", "Hand distressing"],
  },
  {
    id: "packing",
    icon: "box",
    title: "Quality Control & Packing",
    text: "Zero-tolerance final inspection, ironing, tagging and private label packing ready for export.",
    facts: ["Final inspection", "Hang tags & labels", "Export cartons"],
  },
];

export const factoryFacts = [
  { label: "Location", value: "Esenler, Istanbul" },
  { label: "Production area", value: "600 m²" },
  { label: "Monthly capacity", value: "10,000 pcs" },
  { label: "Team", value: "25 employees" },
  { label: "Sewing unit", value: "30 special automatic machines" },
  { label: "Washing unit", value: "85 automatic washing & drying machines" },
  { label: "Field", value: "Integrated denim & woven production" },
];

export const vision = [
  "Keep our staff in a safe and healthy workplace.",
  "Ensure permanent quality for full customer satisfaction.",
  "Follow and apply the newest technology.",
  "Base decisions on technical methods and data.",
  "Run every process with environmental awareness.",
];

export const mission =
  "To maximise customer satisfaction by understanding our customers' expectations, keeping high quality standards and using the right technology and effort.";

export const aboutParagraphs = [
  "Commitment, highest technology and craftsmanship — these three words describe EIC. With more than thirty years in the field, we create fashion garments for several world brands and continuously add new products based on customer input and our own R&D.",
  "Our reputation, nationwide and worldwide, is built on high technology and strict quality control standards. Denim pants, shirts and skirts are produced in our Esenler, Istanbul plant by a team of 25 on 600 m², with a capacity of 10,000 units per month.",
  "We thank our customers for their trust and remain committed to high integrity, high standards, superior products, competitive pricing and outstanding customer service.",
];

export const companyPhotos = [
  { src: "/images/company/2.jpg", alt: "EIC denim production floor in Istanbul" },
  { src: "/images/company/3.jpg", alt: "Sewing line at the EIC factory" },
  { src: "/images/company/1.jpg", alt: "Finished jeans at the EIC factory" },
];

export const gallery = Array.from({ length: 12 }, (_, i) => {
  const n = [1, 2, 3, 5, 6, 8, 9, 10, 11, 12, 16, 17][i];
  return { src: `/images/gallery/${n}.jpeg`, alt: `Private label jeans model ${n}` };
});

export const faqs = [
  {
    q: "What products do you manufacture?",
    a: "All kinds of denim products to order: men's, women's and children's jeans, denim shirts, skirts, jackets and shorts — in denim and woven fabrics.",
  },
  {
    q: "Can you produce under my own brand?",
    a: "Yes. We are a private label jeans manufacturer: we produce with your own labels, patches, trims and packaging, or with our label if you prefer.",
  },
  {
    q: "What is your production capacity?",
    a: "Our Istanbul plant produces up to 10,000 pieces per month on 600 m², with 30 special automatic sewing machines and 85 automatic washing & drying machines.",
  },
  {
    q: "What is the minimum order quantity?",
    a: "MOQ depends on the fabric, wash and trims you choose. Send us your style details and quantities and we will confirm it in your quote.",
  },
  {
    q: "Do you have jeans in stock?",
    a: "Yes, we keep jeans in stock. Contact us for the current stock list and prices.",
  },
  {
    q: "How do I get a quote?",
    a: "Use the contact form, email info@jean-manufacturer.com or message us on WhatsApp. Include your tech pack or reference photos, quantities per style and target delivery date.",
  },
];
