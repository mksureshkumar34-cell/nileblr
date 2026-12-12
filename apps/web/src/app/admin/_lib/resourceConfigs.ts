export type FieldType = "text" | "textarea" | "richtext" | "select" | "checkbox" | "number" | "tags" | "image";

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  options?: string[];
  required?: boolean;
  hint?: string;
  span?: 1 | 2;
}

export interface ResourceConfig {
  key: string;
  apiPath: string;
  title: string;
  singular: string;
  fields: FieldConfig[];
  columns: Array<{ key: string; label: string }>;
  defaultSort?: string;
}

export const RESOURCE_CONFIGS: Record<string, ResourceConfig> = {
  testimonials: {
    key: "testimonials",
    apiPath: "/testimonials",
    title: "Testimonials",
    singular: "Testimonial",
    columns: [
      { key: "name", label: "Name" },
      { key: "designation", label: "Designation" },
      { key: "rating", label: "Rating" },
      { key: "published", label: "Published" }
    ],
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "designation", label: "Designation", type: "text" },
      { key: "company", label: "Company", type: "text" },
      { key: "photo", label: "Photo", type: "image" },
      { key: "rating", label: "Rating (1-5)", type: "number" },
      { key: "testimonial", label: "Testimonial", type: "textarea", required: true, span: 2 },
      { key: "sortOrder", label: "Sort order", type: "number" },
      { key: "published", label: "Published", type: "checkbox" }
    ]
  },
  faqs: {
    key: "faqs",
    apiPath: "/faqs",
    title: "FAQs",
    singular: "FAQ",
    columns: [
      { key: "question", label: "Question" },
      { key: "category", label: "Category" },
      { key: "published", label: "Published" }
    ],
    fields: [
      { key: "question", label: "Question", type: "text", required: true, span: 2 },
      { key: "answer", label: "Answer", type: "richtext", required: true, span: 2, hint: "HTML is allowed." },
      { key: "category", label: "Category", type: "text" },
      { key: "sortOrder", label: "Sort order", type: "number" },
      { key: "published", label: "Published", type: "checkbox" }
    ]
  },
  gallery: {
    key: "gallery",
    apiPath: "/gallery",
    title: "Gallery",
    singular: "Gallery item",
    columns: [
      { key: "title", label: "Title" },
      { key: "category", label: "Category" },
      { key: "published", label: "Published" }
    ],
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "category", label: "Category", type: "text" },
      { key: "image", label: "Image", type: "image", required: true },
      { key: "caption", label: "Caption", type: "text", span: 2 },
      { key: "width", label: "Image width (px)", type: "number", hint: "Optional. With height, lets the gallery keep the photo's true shape instead of cropping it." },
      { key: "height", label: "Image height (px)", type: "number" },
      { key: "featured", label: "Show on home page", type: "checkbox", hint: "Featured photos appear in the home page's \"Life at Nile\" strip." },
      { key: "sortOrder", label: "Sort order", type: "number" },
      { key: "published", label: "Published", type: "checkbox" }
    ]
  },
  languages: {
    key: "languages",
    apiPath: "/languages",
    title: "Languages",
    singular: "Language",
    columns: [
      { key: "name", label: "Name" },
      { key: "category", label: "Category" },
      { key: "slug", label: "Slug" },
      { key: "status", label: "Status" }
    ],
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "slug", label: "Slug", type: "text", hint: "Leave blank to auto-generate from name." },
      { key: "category", label: "Category", type: "select", options: ["foreign", "indian"] },
      { key: "status", label: "Status", type: "select", options: ["draft", "published", "archived"] },
      { key: "image", label: "Image", type: "image" },
      { key: "image2", label: "Secondary image", type: "image" },
      { key: "shortDescription", label: "Short description", type: "textarea", span: 2 },
      { key: "description", label: "Description", type: "richtext", span: 2, hint: "HTML is allowed." },
      { key: "levels", label: "Levels", type: "tags", hint: "Comma-separated, e.g. Beginner, Intermediate, Advanced" },
      { key: "duration", label: "Duration", type: "text" },
      { key: "hours", label: "Hours", type: "text" },
      { key: "fees", label: "Fees", type: "text" },
      { key: "certification", label: "Certification", type: "text" },
      { key: "eligibility", label: "Eligibility", type: "text" },
      { key: "benefits", label: "Benefits", type: "tags", hint: "Comma-separated" },
      { key: "cta.label", label: "CTA label", type: "text" },
      { key: "cta.href", label: "CTA link", type: "text" }
    ]
  },
  courses: {
    key: "courses",
    apiPath: "/courses",
    title: "Courses",
    singular: "Course",
    columns: [
      { key: "name", label: "Name" },
      { key: "category", label: "Category" },
      { key: "slug", label: "Slug" },
      { key: "status", label: "Status" }
    ],
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "slug", label: "Slug", type: "text", hint: "Leave blank to auto-generate from name." },
      { key: "category", label: "Category", type: "text" },
      { key: "status", label: "Status", type: "select", options: ["draft", "published", "archived"] },
      { key: "image", label: "Image", type: "image" },
      { key: "description", label: "Description", type: "textarea", span: 2 },
      { key: "content", label: "Content", type: "richtext", span: 2, hint: "HTML is allowed." },
      { key: "duration", label: "Duration", type: "text" },
      { key: "hours", label: "Hours", type: "text" },
      { key: "levels", label: "Levels", type: "tags", hint: "Comma-separated" },
      { key: "eligibility", label: "Eligibility", type: "text" },
      { key: "curriculum", label: "Curriculum", type: "textarea", span: 2 },
      { key: "certification", label: "Certification", type: "text" },
      { key: "pricing", label: "Pricing", type: "text" },
      { key: "cta.label", label: "CTA label", type: "text" },
      { key: "cta.href", label: "CTA link", type: "text" }
    ]
  },
  exams: {
    key: "exams",
    apiPath: "/exams",
    title: "Exam Prep",
    singular: "Exam",
    columns: [
      { key: "name", label: "Name" },
      { key: "slug", label: "Slug" },
      { key: "status", label: "Status" }
    ],
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "slug", label: "Slug", type: "text", hint: "Leave blank to auto-generate from name." },
      { key: "shortName", label: "Short name", type: "text" },
      { key: "status", label: "Status", type: "select", options: ["draft", "published", "archived"] },
      { key: "image", label: "Image", type: "image" },
      { key: "description", label: "Description", type: "textarea", span: 2 },
      { key: "levels", label: "Levels", type: "tags", hint: "Comma-separated" },
      { key: "eligibility", label: "Eligibility", type: "text" },
      { key: "preparationDetails", label: "Preparation details", type: "richtext", span: 2 },
      { key: "courseInfo", label: "Course info", type: "richtext", span: 2 },
      { key: "cta", label: "CTA link", type: "text" },
      { key: "sortOrder", label: "Sort order", type: "number" }
    ]
  },
  redirects: {
    key: "redirects",
    apiPath: "/redirects",
    title: "Redirects",
    singular: "Redirect",
    columns: [
      { key: "from", label: "From" },
      { key: "to", label: "To" },
      { key: "statusCode", label: "Status" },
      { key: "active", label: "Active" }
    ],
    fields: [
      { key: "from", label: "From path", type: "text", required: true, hint: "e.g. /old-page/" },
      { key: "to", label: "To path", type: "text", required: true, hint: "e.g. /new-page/" },
      { key: "statusCode", label: "Status code", type: "select", options: ["301", "302", "307", "308"] },
      { key: "active", label: "Active", type: "checkbox" }
    ]
  }
};

export function getResourceConfig(key: string): ResourceConfig | undefined {
  return RESOURCE_CONFIGS[key];
}
