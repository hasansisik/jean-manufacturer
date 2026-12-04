/**
 * Language-independent blog data. Slugs and category keys are shared by every
 * locale; titles and article bodies live in content/blog/<locale>.ts.
 */

export const blogCategories = ["private-label", "fabrics-washes", "production", "sourcing"] as const;

export type BlogCategory = (typeof blogCategories)[number];

export type PostMeta = {
  slug: string;
  category: BlogCategory;
  date: string; // ISO date
  readingMinutes: number;
  image: string;
};

/** Newest first. */
export const posts: PostMeta[] = [
  {
    slug: "how-to-start-a-private-label-jeans-brand",
    category: "private-label",
    date: "2026-11-24",
    readingMinutes: 5,
    image: "/images/gallery/2.jpeg",
  },
  {
    slug: "guide-to-denim-washes",
    category: "fabrics-washes",
    date: "2026-11-10",
    readingMinutes: 6,
    image: "/images/gallery/9.jpeg",
  },
  {
    slug: "inside-our-istanbul-jeans-factory",
    category: "production",
    date: "2026-10-28",
    readingMinutes: 4,
    image: "/images/company/2.jpg",
  },
  {
    slug: "what-is-a-tech-pack-for-jeans",
    category: "private-label",
    date: "2026-10-14",
    readingMinutes: 5,
    image: "/images/gallery/16.jpeg",
  },
  {
    slug: "stretch-vs-rigid-denim",
    category: "fabrics-washes",
    date: "2026-09-30",
    readingMinutes: 4,
    image: "/images/gallery/7.jpeg",
  },
  {
    slug: "why-manufacture-jeans-in-turkey",
    category: "sourcing",
    date: "2026-09-16",
    readingMinutes: 5,
    image: "/images/gallery/3.jpeg",
  },
];
