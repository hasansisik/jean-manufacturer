/**
 * English blog articles — source of truth for translations.
 * Keys are post slugs (see content/blog/meta.ts) and must not be translated.
 */

export type Block = { type: "p"; text: string } | { type: "h2"; text: string } | { type: "ul"; items: string[] };

export type PostContent = {
  title: string;
  excerpt: string;
  body: Block[];
};

export type BlogContent = Record<string, PostContent>;

const posts: BlogContent = {
  "how-to-start-a-private-label-jeans-brand": {
    title: "How to start a private label jeans brand",
    excerpt:
      "From defining your fit to approving the first bulk order — the key steps to launching your own denim line with a manufacturer.",
    body: [
      {
        type: "p",
        text: "Launching a jeans brand no longer requires owning a factory. With private label manufacturing, you design the product and your partner produces it under your brand. Here are the steps we see successful brands follow.",
      },
      { type: "h2", text: "1. Define your customer and your fit" },
      {
        type: "p",
        text: "Start with who you are selling to. A streetwear audience may want super skinny, heavily distressed styles, while a premium audience may prefer straight fits in rigid or low-stretch denim. Pick two or three core fits instead of trying to cover everything.",
      },
      { type: "h2", text: "2. Choose fabric and washes" },
      {
        type: "p",
        text: "Fabric weight, stretch level and colour determine how the jeans feel and age. Washes give each style its personality. Ask your manufacturer for fabric swatches and wash references before you decide.",
      },
      { type: "h2", text: "3. Prepare a tech pack" },
      {
        type: "p",
        text: "A tech pack is the instruction manual for your jeans: measurements, construction details, trims, labels and wash standard. The clearer it is, the faster and more accurate your samples will be.",
      },
      { type: "h2", text: "4. Approve samples" },
      {
        type: "p",
        text: "Your manufacturer produces a fit sample and a wash sample. Check measurements, comfort, stitching and colour carefully. It is normal to go through one or two rounds of corrections.",
      },
      { type: "h2", text: "5. Plan your branding" },
      {
        type: "ul",
        items: [
          "Woven or leather waistband labels",
          "Branded buttons and rivets",
          "Back-pocket embroidery",
          "Hang tags, size stickers and polybags",
        ],
      },
      { type: "h2", text: "6. Place your bulk order" },
      {
        type: "p",
        text: "Once the sample is approved, bulk production follows the same standard. Agree on quantities per style, size split, packing method and delivery date in writing. At EIC, we handle every step in our Istanbul plant — from pattern to export packing.",
      },
    ],
  },

  "guide-to-denim-washes": {
    title: "A practical guide to denim washes",
    excerpt:
      "Rinse, stone, enzyme, bleach, tint and destroy — what each wash does to your jeans and how to choose the right one for your collection.",
    body: [
      {
        type: "p",
        text: "The same fabric can look completely different depending on the wash. Washing changes colour, softness and character — and it is where much of a jean's value is created.",
      },
      { type: "h2", text: "Rinse wash" },
      {
        type: "p",
        text: "A short wash that removes excess dye and starch while keeping the deep indigo colour. Clean and dark, ideal for smart and minimal collections.",
      },
      { type: "h2", text: "Stone wash" },
      {
        type: "p",
        text: "Garments are tumbled with pumice stones to fade the colour unevenly and soften the fabric. It creates the classic worn-in look.",
      },
      { type: "h2", text: "Enzyme wash" },
      {
        type: "p",
        text: "Enzymes break down surface fibres to give a soft hand-feel and a fade similar to stone wash, with less stress on the fabric.",
      },
      { type: "h2", text: "Bleach wash" },
      {
        type: "p",
        text: "Bleach lightens the indigo to sky-blue and almost-white tones. Popular for summer collections and vintage-inspired styles.",
      },
      { type: "h2", text: "Tint and dye" },
      {
        type: "p",
        text: "A tint adds a subtle colour cast — dirty, green or yellow — on top of the wash for a heritage or vintage look.",
      },
      { type: "h2", text: "Destroy and repair" },
      {
        type: "p",
        text: "Rips, abrasions and repair stitching are applied by hand or laser before washing. Every piece ends up slightly unique.",
      },
      { type: "h2", text: "How to choose" },
      {
        type: "ul",
        items: [
          "Match the wash to your customer and season",
          "Always approve a physical wash sample",
          "Keep a reference standard for bulk production",
        ],
      },
      {
        type: "p",
        text: "Our washing & fashion unit runs 85 automatic washing and drying machines, so every wash can be developed and repeated consistently in-house.",
      },
    ],
  },

  "inside-our-istanbul-jeans-factory": {
    title: "Inside our Istanbul jeans factory",
    excerpt:
      "A walk through the units that turn a tech pack into finished, packed jeans — all under one roof in Esenler, Istanbul.",
    body: [
      {
        type: "p",
        text: "Our plant in Esenler, Istanbul is an integrated denim and woven production facility. On 600 m², a team of 25 produces up to 10,000 pieces per month. Here is how an order moves through the factory.",
      },
      { type: "h2", text: "Pattern & sampling" },
      {
        type: "p",
        text: "Pattern makers translate your design or reference garment into graded patterns and produce fit samples for approval.",
      },
      { type: "h2", text: "Cutting" },
      {
        type: "p",
        text: "Fabric is relaxed, spread and cut precisely, with shade sorting to keep colour consistent across the order.",
      },
      { type: "h2", text: "Embroidery and sewing" },
      {
        type: "p",
        text: "Logos and pocket designs are embroidered in-house. Our sewing line is equipped with 30 special automatic machines for consistent, durable seams.",
      },
      { type: "h2", text: "Washing & fashion" },
      {
        type: "p",
        text: "With 85 automatic washing and drying machines, this unit gives every jean its final colour and character.",
      },
      { type: "h2", text: "Quality control & packing" },
      {
        type: "p",
        text: "Every piece is inspected before ironing, tagging and private label packing. Our motto sums up the approach: do it right the first time.",
      },
    ],
  },

  "what-is-a-tech-pack-for-jeans": {
    title: "What is a tech pack for jeans?",
    excerpt:
      "The document that tells your manufacturer exactly how to make your jeans — and what to include so your samples come out right.",
    body: [
      {
        type: "p",
        text: "A tech pack is a set of technical documents that describes your product in detail. For jeans, it removes guesswork and helps your manufacturer quote accurately and sample faster.",
      },
      { type: "h2", text: "What to include" },
      {
        type: "ul",
        items: [
          "Flat sketches of the front, back and details",
          "Measurement chart with tolerances for every size",
          "Fabric: composition, weight and stretch",
          "Wash standard or reference photos",
          "Trims: buttons, rivets, zips, thread colours",
          "Labels, embroidery and print placements",
          "Packing instructions",
        ],
      },
      { type: "h2", text: "No tech pack? No problem" },
      {
        type: "p",
        text: "Many brands start with a reference garment or photos. Our pattern & sampling unit can copy and adapt an existing jean and help you build the specification step by step.",
      },
      { type: "h2", text: "Why it matters" },
      {
        type: "p",
        text: "A clear tech pack means fewer sample rounds, more accurate pricing and a bulk order that matches what you approved.",
      },
    ],
  },

  "stretch-vs-rigid-denim": {
    title: "Stretch vs rigid denim: which to choose?",
    excerpt:
      "How stretch content changes fit, comfort and durability — and which denim type suits each style in your collection.",
    body: [
      {
        type: "p",
        text: "One of the first decisions in developing a jean is how much stretch the fabric should have. It affects fit, comfort, recovery and how the jeans age.",
      },
      { type: "h2", text: "Rigid denim" },
      {
        type: "p",
        text: "Made from 100% cotton with no elastane. It feels firm at first, moulds to the body over time and fades with a strong, authentic character. Best for straight, relaxed and heritage fits.",
      },
      { type: "h2", text: "Comfort stretch" },
      {
        type: "p",
        text: "A small amount of elastane adds flexibility while keeping a classic denim look. A versatile choice for slim and regular fits.",
      },
      { type: "h2", text: "High stretch" },
      {
        type: "p",
        text: "More elastane gives maximum comfort and a close fit. It is the standard for skinny and super skinny styles.",
      },
      { type: "h2", text: "Our advice" },
      {
        type: "ul",
        items: [
          "Match stretch level to the fit, not the other way round",
          "Check recovery — good stretch denim returns to shape",
          "Test the wash on the chosen fabric before bulk",
        ],
      },
    ],
  },

  "why-manufacture-jeans-in-turkey": {
    title: "Why manufacture jeans in Turkey?",
    excerpt:
      "Proximity to Europe, a deep denim supply chain and flexible production — why many brands source their jeans from Turkey.",
    body: [
      {
        type: "p",
        text: "Turkey has a long tradition in textiles and denim. For brands in Europe and beyond, it offers a strong mix of quality, speed and flexibility.",
      },
      { type: "h2", text: "Close to European markets" },
      {
        type: "p",
        text: "Istanbul sits between Europe and Asia. Shorter transit times than distant sourcing regions help brands react faster to trends and restock best-sellers.",
      },
      { type: "h2", text: "A complete supply chain" },
      {
        type: "p",
        text: "Fabric mills, trim suppliers, laundries and garment factories work close to each other, which makes development and production more efficient.",
      },
      { type: "h2", text: "Craftsmanship and flexibility" },
      {
        type: "p",
        text: "Experienced teams can handle complex washes and details, and many manufacturers work with smaller, more flexible order sizes.",
      },
      { type: "h2", text: "Working with EIC" },
      {
        type: "p",
        text: "With over thirty years of experience and all production units under one roof in Istanbul, we help brands go from idea to finished, packed jeans with one partner.",
      },
    ],
  },
};

export default posts;
