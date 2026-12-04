/** Dashboard data types and constants — safe to import from Client Components. */

export type Translation = {
  title?: string;
  excerpt?: string;
  content?: string;
  metaTitle?: string;
  metaDescription?: string;
};

export type AdminBlog = {
  _id: string;
  slug: string;
  category: string;
  coverImage: { url: string; publicId?: string };
  translations: Partial<Record<string, Translation>>;
  isPublished: boolean;
  publishedAt?: string;
  readingMinutes: number;
  updatedAt: string;
};

export type AdminBlogRow = {
  id: string;
  slug: string;
  category: string;
  coverImage: string;
  title: string;
  isPublished: boolean;
  publishedAt?: string;
  updatedAt: string;
  locales: string[];
};

export type AdminCategory = {
  _id: string;
  slug: string;
  order: number;
  translations: Partial<Record<string, { name?: string; description?: string }>>;
};

export type AdminCategoryRow = {
  id: string;
  slug: string;
  order: number;
  name: string;
  locales: string[];
  postCount: number;
};

export const MESSAGE_STATUSES = ["Yeni", "Okundu", "Yanıtlandı", "Arşivlendi", "Spam"] as const;
export type MessageStatus = (typeof MESSAGE_STATUSES)[number];

export type ContactMessage = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  country?: string;
  product?: string;
  quantity?: string;
  subject?: string;
  message: string;
  locale?: string;
  status: MessageStatus;
  note?: string;
  createdAt: string;
};

export type DashboardStats = {
  stats: {
    blogs: { published: number; drafts: number; total: number };
    messages: { new: number; last30Days: number; total: number };
  };
  recentMessages: ContactMessage[];
  recentBlogs: { id: string; slug: string; title: string; isPublished: boolean; updatedAt: string }[];
};

export type MessageList = {
  messages: ContactMessage[];
  total: number;
  currentPage: number;
  totalPages: number;
};

/** Async request lifecycle stored in every data slice. */
export type RequestStatus = "idle" | "loading" | "succeeded" | "failed";
