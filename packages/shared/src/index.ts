// Shared TypeScript types for the Nile CMS platform.
// These mirror the Mongoose schemas in apps/api/src/models and are used
// across the API and the Next.js frontend.

export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR';
export type ContentStatus = 'draft' | 'published' | 'archived';
export type EnquiryStatus = 'new' | 'contacted' | 'qualified' | 'closed' | 'spam';
export type SectionVisibility = 'visible' | 'hidden';

export interface BaseDocument {
  _id?: string;
  createdAt?: string;
  updatedAt?: string;
}

// ---------- Users ----------
export interface User extends BaseDocument {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  isActive: boolean;
  lastLoginAt?: string;
}

// ---------- SEO ----------
export interface SEO {
  title?: string;
  description?: string;
  canonical?: string;
  robots?: {
    index: boolean;
    follow: boolean;
  };
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  schemaType?: string;
  breadcrumbName?: string;
  excludeFromSitemap?: boolean;
}

// ---------- Section builder ----------
export interface SectionButton {
  label?: string;
  href?: string;
  variant?: string;
}

export type SectionType =
  | 'hero'
  | 'richtext'
  | 'text'
  | 'image'
  | 'image_text'
  | 'two_column'
  | 'three_column'
  | 'cards'
  | 'course_grid'
  | 'language_grid'
  | 'exam_grid'
  | 'testimonials'
  | 'gallery'
  | 'faq'
  | 'statistics'
  | 'logo_grid'
  | 'cta'
  | 'contact'
  | 'video'
  | 'quote'
  | 'article_grid'
  | 'related'
  | 'breadcrumbs';

export interface Section extends BaseDocument {
  type: SectionType;
  title?: string;
  subtitle?: string;
  content?: string; // rich text (HTML) - sanitized
  images?: { url?: string; alt?: string }[];
  buttons?: SectionButton[];
  links?: { label?: string; href?: string }[];
  visible: boolean;
  sortOrder: number;
  background?: string;
  cssClass?: string;
  stats?: { value?: string; label?: string }[];
  settings?: Record<string, unknown>;
}

// ---------- Pages ----------
export interface Page extends BaseDocument {
  name: string;
  slug: string;
  pageTitle?: string;
  content?: string;
  featuredImage?: string;
  status: ContentStatus;
  template?: string;
  sections: Section[];
  seo: SEO;
  publishedAt?: string;
  updatedBy?: string;
}

// ---------- Menus ----------
export interface MenuItem extends BaseDocument {
  label: string;
  url?: string;
  pageId?: string;
  parentId?: string | null;
  order: number;
  visible: boolean;
  isDropdown?: boolean;
}

export interface Menu extends BaseDocument {
  name: string; // e.g. 'main-navigation', 'footer'
  location: string;
  items: MenuItem[];
}

// ---------- Languages ----------
export interface Language extends BaseDocument {
  name: string;
  slug: string;
  category: 'foreign' | 'indian';
  shortDescription?: string;
  description?: string; // rich text
  image?: string;
  levels?: string[];
  duration?: string;
  hours?: string;
  fees?: string;
  certification?: string;
  curriculum?: string[] | string;
  benefits?: string[];
  eligibility?: string;
  cta?: { label?: string; href?: string };
  faqs?: string[]; // FAQ ids
  relatedLanguages?: string[];
  relatedCourses?: string[];
  relatedExams?: string[];
  seo: SEO;
  status: ContentStatus;
}

// ---------- Courses ----------
export interface Course extends BaseDocument {
  name: string;
  slug: string;
  category?: string;
  description?: string; // short
  content?: string; // rich text
  duration?: string;
  hours?: string;
  levels?: string[];
  eligibility?: string;
  curriculum?: string;
  certification?: string;
  pricing?: string;
  image?: string;
  cta?: { label?: string; href?: string };
  faqs?: string[];
  relatedLanguages?: string[];
  relatedExams?: string[];
  seo: SEO;
  status: ContentStatus;
}

// ---------- Exams ----------
export interface Exam extends BaseDocument {
  name: string;
  slug: string;
  description?: string;
  levels?: string[];
  eligibility?: string;
  preparation?: string;
  courses?: string;
  image?: string;
  faqs?: string[];
  cta?: { label?: string; href?: string };
  seo: SEO;
  status: ContentStatus;
}

// ---------- Testimonials ----------
export interface Testimonial extends BaseDocument {
  name: string;
  photo?: string;
  designation?: string;
  company?: string;
  quote: string;
  rating?: number;
  sortOrder: number;
  status: ContentStatus;
}

// ---------- Gallery ----------
export interface GalleryItem extends BaseDocument {
  title?: string;
  caption?: string;
  image?: string;
  category?: string;
  sortOrder: number;
  status: ContentStatus;
}

export interface Gallery extends BaseDocument {
  name: string;
  slug: string;
  description?: string;
  items: GalleryItem[];
  status: ContentStatus;
}

// ---------- Media ----------
export interface MediaItem extends BaseDocument {
  filename: string;
  url: string;
  alt?: string;
  title?: string;
  caption?: string;
  description?: string;
  mimeType?: string;
  size?: number;
  width?: number;
  height?: number;
}

// ---------- FAQ ----------
export interface FAQ extends BaseDocument {
  question: string;
  answer: string;
  category?: string;
  sortOrder: number;
  status: ContentStatus;
  refType?: 'page' | 'language' | 'course' | 'exam' | 'article' | 'location';
  refId?: string;
}

// ---------- Articles ----------
export interface Article extends BaseDocument {
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  featuredImage?: string;
  author?: string; // Author id
  category?: string[];
  tags?: string[];
  publishedAt?: string;
  seo: SEO;
  status: ContentStatus;
  related?: string[];
}

export interface Author extends BaseDocument {
  name: string;
  photo?: string;
  designation?: string;
  bio?: string;
  credentials?: string;
  profileUrl?: string;
}

// ---------- Locations ----------
export interface Location extends BaseDocument {
  name: string;
  slug: string;
  address?: string;
  phone?: string;
  phone2?: string;
  email?: string;
  mapUrl?: string;
  latitude?: number;
  longitude?: number;
  description?: string;
  services?: string[];
  faqs?: string[];
  image?: string;
  seo: SEO;
  schema?: Record<string, unknown>;
  status: ContentStatus;
}

// ---------- Enquiries ----------
export interface Enquiry extends BaseDocument {
  name: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  course?: string;
  language?: string;
  exam?: string;
  location?: string;
  message?: string;
  sourcePage?: string;
  status: EnquiryStatus;
}

// ---------- Redirects ----------
export interface Redirect extends BaseDocument {
  from: string;
  to: string;
  statusCode: number; // 301
  active: boolean;
}

// ---------- Settings ----------
export interface SiteSettings {
  businessName: string;
  logo?: string;
  favicon?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  pin?: string;
  phone?: string;
  phone2?: string;
  mobile?: string;
  email?: string;
  email2?: string;
  whatsapp?: string;
  social?: { facebook?: string; youtube?: string; instagram?: string; twitter?: string; linkedin?: string };
  mapUrl?: string;
  openingHours?: string;
  copyright?: string;
  defaultSeoTitle?: string;
  defaultSeoDescription?: string;
  defaultOgImage?: string;
  serviceAreas?: string[];
  latitude?: number;
  longitude?: number;
  customScripts?: string[]; // SUPER_ADMIN only
}

export interface AnalyticsSettings {
  gaEnabled: boolean;
  gaId?: string;
  gtmEnabled: boolean;
  gtmId?: string;
  clarityEnabled: boolean;
  clarityId?: string;
  searchConsoleVerification?: string;
  bingVerification?: string;
}

export interface ConsentSettings {
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

// API response wrapper
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ListResponse<T = unknown> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}
