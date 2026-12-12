"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/models/Testimonial.ts
var Testimonial_exports = {};
__export(Testimonial_exports, {
  Testimonial: () => Testimonial,
  default: () => Testimonial_default
});
var import_mongoose7, testimonialSchema, Testimonial, Testimonial_default;
var init_Testimonial = __esm({
  "src/models/Testimonial.ts"() {
    "use strict";
    import_mongoose7 = __toESM(require("mongoose"), 1);
    testimonialSchema = new import_mongoose7.Schema(
      {
        name: { type: String, required: true },
        photo: String,
        designation: String,
        company: String,
        testimonial: { type: String, required: true },
        rating: { type: Number, min: 1, max: 5, default: 5 },
        sortOrder: { type: Number, default: 0 },
        published: { type: Boolean, default: true }
      },
      { timestamps: true }
    );
    Testimonial = import_mongoose7.default.models.Testimonial || import_mongoose7.default.model("Testimonial", testimonialSchema);
    Testimonial_default = Testimonial;
  }
});

// api/index.ts
var index_exports = {};
__export(index_exports, {
  default: () => handler
});
module.exports = __toCommonJS(index_exports);
var import_mongoose19 = __toESM(require("mongoose"), 1);

// src/app.ts
var import_express10 = __toESM(require("express"), 1);
var import_helmet = __toESM(require("helmet"), 1);
var import_cors = __toESM(require("cors"), 1);
var import_morgan = __toESM(require("morgan"), 1);
var import_path2 = __toESM(require("path"), 1);
var import_express_rate_limit = __toESM(require("express-rate-limit"), 1);

// src/config/index.ts
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var config = {
  env: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 4e3,
  mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/nilecms",
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  apiUrl: process.env.API_URL || "http://localhost:4000",
  media: {
    provider: process.env.MEDIA_STORAGE_PROVIDER || "local",
    url: process.env.MEDIA_STORAGE_URL || "",
    key: process.env.MEDIA_STORAGE_KEY || "",
    secret: process.env.MEDIA_STORAGE_SECRET || "",
    bucket: process.env.MEDIA_STORAGE_BUCKET || "",
    publicUrl: process.env.PUBLIC_MEDIA_URL || ""
  }
};

// src/utils/errors.ts
var AppError = class extends Error {
  statusCode;
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
};
var notFound = (req2, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req2.originalUrl}` });
};
var errorHandler = (err, req2, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Server Error";
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors || {}).map((e) => e.message).join(", ");
  }
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource id";
  }
  if (err.code === 11e3) {
    statusCode = 400;
    const field = Object.keys(err.keyValue || {})[0] || "value";
    message = `Duplicate value for ${field}`;
  }
  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  }
  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "production" ? void 0 : err.stack
  });
};
var asyncHandler = (fn) => {
  return (req2, res, next) => {
    Promise.resolve(fn(req2, res, next)).catch(next);
  };
};

// src/models/Page.ts
var import_mongoose2 = __toESM(require("mongoose"), 1);

// src/models/seoSchema.ts
var import_mongoose = require("mongoose");
var seoSchema = new import_mongoose.Schema(
  {
    seoTitle: { type: String, trim: true },
    seoDescription: { type: String, trim: true },
    canonical: { type: String, trim: true },
    robots: {
      index: { type: Boolean, default: true },
      follow: { type: Boolean, default: true }
    },
    ogTitle: { type: String, trim: true },
    ogDescription: { type: String, trim: true },
    ogImage: { type: String, trim: true },
    twitterTitle: { type: String, trim: true },
    twitterDescription: { type: String, trim: true },
    twitterImage: { type: String, trim: true },
    schemaType: { type: String, trim: true },
    breadcrumbName: { type: String, trim: true },
    includeInSitemap: { type: Boolean, default: true }
  },
  { _id: false }
);

// src/models/Page.ts
var sectionSchema = new import_mongoose2.Schema(
  {
    type: { type: String, required: true },
    title: { type: String, trim: true },
    subtitle: { type: String, trim: true },
    content: { type: String },
    images: [
      {
        src: { type: String },
        alt: { type: String }
      },
      { _id: false }
    ],
    buttons: [
      {
        label: { type: String },
        href: { type: String },
        variant: { type: String }
      },
      { _id: false }
    ],
    links: [
      {
        label: { type: String },
        href: { type: String }
      },
      { _id: false }
    ],
    visible: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    background: { type: String },
    cssClass: { type: String },
    items: { type: import_mongoose2.Schema.Types.Mixed, default: [] },
    stats: [
      {
        value: { type: String },
        label: { type: String }
      },
      { _id: false }
    ],
    settings: { type: import_mongoose2.Schema.Types.Mixed, default: {} }
  },
  { timestamps: false }
);
var pageSchema = new import_mongoose2.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    pageTitle: { type: String, trim: true },
    title: { type: String, trim: true },
    excerpt: { type: String, trim: true },
    breadcrumbName: { type: String, trim: true },
    content: { type: String },
    featuredImage: { type: String },
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
    template: { type: String, default: "default" },
    sections: { type: [sectionSchema], default: [] },
    sidebarMenus: [
      {
        title: { type: String },
        links: [{ label: { type: String }, href: { type: String } }, { _id: false }],
        _id: false
      }
    ],
    seo: { type: seoSchema, default: {} },
    publishedAt: { type: Date },
    updatedBy: { type: String }
  },
  { timestamps: true }
);
pageSchema.index({ status: 1 });
var Page = import_mongoose2.default.models.Page || import_mongoose2.default.model("Page", pageSchema);
var Section = import_mongoose2.default.models.Section || import_mongoose2.default.model("Section", sectionSchema);
var Page_default = Page;

// src/models/Language.ts
var import_mongoose3 = __toESM(require("mongoose"), 1);
var languageSchema = new import_mongoose3.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    category: { type: String, enum: ["foreign", "indian"], default: "foreign" },
    shortDescription: { type: String, trim: true },
    description: { type: String },
    image: { type: String },
    image2: { type: String },
    levels: { type: [String], default: [] },
    duration: { type: String },
    hours: { type: String },
    fees: { type: String },
    certification: { type: String },
    curriculum: { type: import_mongoose3.Schema.Types.Mixed },
    benefits: { type: [String], default: [] },
    eligibility: { type: String },
    cta: {
      label: { type: String },
      href: { type: String },
      _id: false
    },
    faqs: { type: [import_mongoose3.Schema.Types.ObjectId], ref: "FAQ", default: [] },
    relatedLanguages: { type: [String], default: [] },
    relatedCourses: { type: [String], default: [] },
    relatedExams: { type: [String], default: [] },
    seo: { type: seoSchema, default: {} },
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
    publishedAt: { type: Date }
  },
  { timestamps: true }
);
languageSchema.index({ category: 1, status: 1 });
var Language = import_mongoose3.default.models.Language || import_mongoose3.default.model("Language", languageSchema);
var Language_default = Language;

// src/models/Course.ts
var import_mongoose4 = __toESM(require("mongoose"), 1);
var courseSchema = new import_mongoose4.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    category: { type: String, trim: true },
    description: { type: String },
    content: { type: String },
    duration: { type: String },
    hours: { type: String },
    levels: { type: [String], default: [] },
    eligibility: { type: String },
    curriculum: { type: String },
    certification: { type: String },
    pricing: { type: String },
    image: { type: String },
    cta: { label: { type: String }, href: { type: String }, _id: false },
    faqs: { type: [import_mongoose4.Schema.Types.ObjectId], ref: "FAQ", default: [] },
    relatedLanguages: { type: [String], default: [] },
    relatedExams: { type: [String], default: [] },
    seo: { type: seoSchema, default: {} },
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
    publishedAt: { type: Date }
  },
  { timestamps: true }
);
var Course = import_mongoose4.default.models.Course || import_mongoose4.default.model("Course", courseSchema);
var Course_default = Course;

// src/models/Exam.ts
var import_mongoose6 = __toESM(require("mongoose"), 1);

// src/models/_common.ts
var import_mongoose5 = __toESM(require("mongoose"), 1);
var seoSchema2 = new import_mongoose5.Schema(
  {
    title: String,
    description: String,
    canonical: String,
    robots: String,
    ogTitle: String,
    ogDescription: String,
    ogImage: String,
    twitterTitle: String,
    twitterDescription: String,
    twitterImage: String,
    schemaType: String,
    schema: import_mongoose5.Schema.Types.Mixed,
    noindex: { type: Boolean, default: false },
    nofollow: { type: Boolean, default: false },
    sitemapIncluded: { type: Boolean, default: true },
    sitemapPriority: { type: Number, default: 0.5 },
    sitemapChangeFreq: { type: String, default: "monthly" }
  },
  { _id: false }
);
var buttonSchema = new import_mongoose5.Schema(
  {
    label: String,
    url: String,
    style: { type: String, default: "primary" },
    newTab: { type: Boolean, default: false }
  },
  { _id: false }
);
var faqItemSchema = new import_mongoose5.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true }
  },
  { _id: false }
);
var linkSchema = new import_mongoose5.Schema(
  {
    label: String,
    url: String
  },
  { _id: false }
);

// src/models/Exam.ts
var examSchema = new import_mongoose6.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    shortName: String,
    description: String,
    levels: [String],
    eligibility: String,
    preparationDetails: String,
    courseInfo: String,
    image: String,
    cta: String,
    faqs: [faqItemSchema],
    relatedCourses: [{ type: import_mongoose6.Schema.Types.ObjectId, ref: "Course" }],
    relatedLanguages: [{ type: import_mongoose6.Schema.Types.ObjectId, ref: "Language" }],
    seo: seoSchema2,
    status: { type: String, enum: ["published", "draft", "archived"], default: "published", index: true },
    sortOrder: { type: Number, default: 0 },
    publishedAt: Date
  },
  { timestamps: true }
);
var Exam = import_mongoose6.default.models.Exam || import_mongoose6.default.model("Exam", examSchema);
var Exam_default = Exam;

// src/app.ts
init_Testimonial();

// src/models/Gallery.ts
var import_mongoose8 = __toESM(require("mongoose"), 1);
var galleryItemSchema = new import_mongoose8.Schema(
  {
    title: String,
    caption: String,
    image: { type: String, required: true },
    category: String,
    width: Number,
    height: Number,
    featured: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
    published: { type: Boolean, default: true }
  },
  { timestamps: true }
);
var gallerySchema = new import_mongoose8.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: String,
    category: String,
    cover: String,
    items: [{ type: import_mongoose8.Schema.Types.ObjectId, ref: "GalleryItem" }],
    published: { type: Boolean, default: true }
  },
  { timestamps: true }
);
var GalleryItem = import_mongoose8.default.models.GalleryItem || import_mongoose8.default.model("GalleryItem", galleryItemSchema);
var Gallery = import_mongoose8.default.models.Gallery || import_mongoose8.default.model("Gallery", gallerySchema);

// src/models/FAQ.ts
var import_mongoose9 = __toESM(require("mongoose"), 1);
var faqSchema = new import_mongoose9.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    category: String,
    sortOrder: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
    targetType: {
      type: String,
      enum: ["page", "language", "course", "exam", "article", "location", "general"],
      default: "general"
    },
    targetId: { type: import_mongoose9.Schema.Types.ObjectId, default: null }
  },
  { timestamps: true }
);
faqSchema.index({ targetType: 1, targetId: 1 });
var FAQ = import_mongoose9.default.models.FAQ || import_mongoose9.default.model("FAQ", faqSchema);
var FAQ_default = FAQ;

// src/models/Article.ts
var import_mongoose10 = __toESM(require("mongoose"), 1);
var authorSchema = new import_mongoose10.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    photo: String,
    designation: String,
    bio: String,
    credentials: String,
    profileUrl: String
  },
  { timestamps: true }
);
var categorySchema = new import_mongoose10.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: String
  },
  { timestamps: true }
);
var articleSchema = new import_mongoose10.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    excerpt: String,
    content: { type: String, required: true },
    featuredImage: String,
    author: { type: import_mongoose10.Schema.Types.ObjectId, ref: "Author" },
    category: { type: import_mongoose10.Schema.Types.ObjectId, ref: "Category" },
    tags: [String],
    publishedAt: Date,
    status: { type: String, enum: ["published", "draft", "archived"], default: "draft", index: true },
    seo: seoSchema2,
    related: {
      languages: [{ type: import_mongoose10.Schema.Types.ObjectId, ref: "Language" }],
      courses: [{ type: import_mongoose10.Schema.Types.ObjectId, ref: "Course" }],
      exams: [{ type: import_mongoose10.Schema.Types.ObjectId, ref: "Exam" }],
      articles: [{ type: import_mongoose10.Schema.Types.ObjectId, ref: "Article" }]
    }
  },
  { timestamps: true }
);
articleSchema.index({ status: 1, publishedAt: -1 });
var Author = import_mongoose10.default.models.Author || import_mongoose10.default.model("Author", authorSchema);
var Category = import_mongoose10.default.models.Category || import_mongoose10.default.model("Category", categorySchema);
var Article = import_mongoose10.default.models.Article || import_mongoose10.default.model("Article", articleSchema);
var Article_default = Article;

// src/models/Location.ts
var import_mongoose11 = __toESM(require("mongoose"), 1);
var locationSchema = new import_mongoose11.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    address: String,
    city: String,
    state: String,
    country: String,
    pin: String,
    phone: String,
    email: String,
    lat: Number,
    lng: Number,
    mapUrl: String,
    openingHours: String,
    description: String,
    services: [String],
    image: String,
    faqs: [faqItemSchema],
    seo: seoSchema2,
    status: { type: String, enum: ["published", "draft", "archived"], default: "published", index: true }
  },
  { timestamps: true }
);
var Location = import_mongoose11.default.models.Location || import_mongoose11.default.model("Location", locationSchema);
var Location_default = Location;

// src/models/Menu.ts
var import_mongoose12 = __toESM(require("mongoose"), 1);
var menuItemSchema = new import_mongoose12.Schema(
  {
    label: { type: String, required: true, trim: true },
    url: { type: String, trim: true },
    pageId: { type: import_mongoose12.Schema.Types.ObjectId, ref: "Page" },
    parentId: { type: import_mongoose12.Schema.Types.ObjectId, default: null },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
    isDropdown: { type: Boolean, default: false }
  },
  { _id: true }
);
var menuSchema = new import_mongoose12.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    location: { type: String, required: true },
    items: { type: [menuItemSchema], default: [] }
  },
  { timestamps: true }
);
menuSchema.index({ location: 1 });
var Menu = import_mongoose12.default.models.Menu || import_mongoose12.default.model("Menu", menuSchema);
var Menu_default = Menu;

// src/models/Redirect.ts
var import_mongoose13 = __toESM(require("mongoose"), 1);
var redirectSchema = new import_mongoose13.Schema(
  {
    from: { type: String, required: true, unique: true, trim: true },
    to: { type: String, required: true, trim: true },
    statusCode: { type: Number, default: 301 },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);
var Redirect = import_mongoose13.default.models.Redirect || import_mongoose13.default.model("Redirect", redirectSchema);
var Redirect_default = Redirect;

// src/models/Section.ts
var import_mongoose14 = __toESM(require("mongoose"), 1);
var sectionSchema2 = new import_mongoose14.Schema(
  {
    type: { type: String, required: true },
    name: { type: String, default: "" },
    title: String,
    subtitle: String,
    content: String,
    image: String,
    images: [String],
    buttons: [new import_mongoose14.Schema({ label: String, url: String, style: { type: String, default: "primary" }, newTab: Boolean }, { _id: false })],
    links: [new import_mongoose14.Schema({ label: String, url: String }, { _id: false })],
    visible: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    background: String,
    bgColor: String,
    textAlign: String,
    cssClass: String,
    data: import_mongoose14.Schema.Types.Mixed
  },
  { timestamps: true }
);
var Section2 = import_mongoose14.default.models.Section || import_mongoose14.default.model("Section", sectionSchema2);
var Section_default = Section2;

// src/models/Settings.ts
var import_mongoose15 = __toESM(require("mongoose"), 1);
var settingsBase = {
  updatedBy: { type: import_mongoose15.Schema.Types.ObjectId, ref: "User" }
};
var siteSettingsSchema = new import_mongoose15.Schema(
  {
    ...settingsBase,
    businessName: String,
    tagline: String,
    logo: String,
    logoUrl: String,
    favicon: String,
    address: String,
    addressLine1: String,
    addressLine2: String,
    city: String,
    state: String,
    country: String,
    pin: String,
    phone: String,
    mobile: String,
    email: String,
    emailSecondary: String,
    whatsapp: String,
    social: {
      facebook: String,
      youtube: String,
      instagram: String,
      twitter: String,
      linkedin: String,
      whatsapp: String
    },
    googleMaps: String,
    openingHours: [{ label: String, value: String }],
    copyright: String,
    announcementBar: { enabled: Boolean, text: String },
    defaultSeoTitle: String,
    defaultSeoDescription: String,
    defaultOgImage: String,
    serviceAreas: [String],
    lat: Number,
    lng: Number,
    customScripts: {
      head: String,
      body: String,
      footer: String
    }
  },
  { timestamps: true }
);
var seoSettingsSchema = new import_mongoose15.Schema(
  {
    ...settingsBase,
    organizationName: String,
    organizationLogo: String,
    organizationUrl: String,
    organizationDescription: String,
    socialProfiles: [String],
    schemaEnabled: { type: Boolean, default: true },
    defaultSchemaType: { type: String, default: "EducationalOrganization" }
  },
  { timestamps: true }
);
var analyticsSettingsSchema = new import_mongoose15.Schema(
  {
    ...settingsBase,
    googleAnalytics: { enabled: Boolean, measurementId: String },
    googleTagManager: { enabled: Boolean, containerId: String },
    microsoftClarity: { enabled: Boolean, projectId: String },
    googleSearchConsole: { verification: String },
    bingWebmaster: { verification: String },
    consent: {
      enabled: { type: Boolean, default: true },
      analyticsDefault: { type: String, enum: ["granted", "denied", "not-set"], default: "not-set" }
    }
  },
  { timestamps: true }
);
var SiteSettings = import_mongoose15.default.models.SiteSettings || import_mongoose15.default.model("SiteSettings", siteSettingsSchema);
var SEOSettings = import_mongoose15.default.models.SEOSettings || import_mongoose15.default.model("SEOSettings", seoSettingsSchema);
var AnalyticsSettings = import_mongoose15.default.models.AnalyticsSettings || import_mongoose15.default.model("AnalyticsSettings", analyticsSettingsSchema);

// src/routes/resource.ts
var import_express = require("express");
var import_slugify = __toESM(require("slugify"), 1);

// src/middleware/auth.ts
var import_jsonwebtoken = __toESM(require("jsonwebtoken"), 1);

// src/models/User.ts
var import_mongoose16 = __toESM(require("mongoose"), 1);
var import_bcryptjs = __toESM(require("bcryptjs"), 1);
var schema = new import_mongoose16.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["SUPER_ADMIN", "ADMIN", "EDITOR"], default: "EDITOR" },
    active: { type: Boolean, default: true },
    lastLoginAt: { type: Date }
  },
  { timestamps: true }
);
schema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await import_bcryptjs.default.hash(this.password, 10);
  next();
});
schema.methods.comparePassword = function(candidate) {
  return import_bcryptjs.default.compare(candidate, this.password);
};
var User = import_mongoose16.default.models.User || import_mongoose16.default.model("User", schema);
var User_default = User;

// src/middleware/auth.ts
var protect = async (req2, res, next) => {
  let token;
  if (req2.headers.authorization && req2.headers.authorization.startsWith("Bearer")) {
    token = req2.headers.authorization.split(" ")[1];
  }
  if (!token) return next(new AppError("Not authorized, no token", 401));
  try {
    const decoded = import_jsonwebtoken.default.verify(token, config.jwtSecret);
    const user = await User_default.findById(decoded.id).select("-password");
    if (!user) return next(new AppError("User no longer exists", 401));
    if (!user.active) return next(new AppError("User account disabled", 401));
    req2.user = user;
    next();
  } catch {
    return next(new AppError("Not authorized, invalid token", 401));
  }
};
var authorize = (...roles) => {
  return (req2, res, next) => {
    if (!req2.user) return next(new AppError("Not authorized", 401));
    if (!roles.includes(req2.user.role)) {
      return next(new AppError(`Role ${req2.user.role} is not authorized`, 403));
    }
    next();
  };
};

// src/routes/resource.ts
function buildResource(spec) {
  const admin = (0, import_express.Router)();
  const pub = (0, import_express.Router)();
  if (spec.withSlug) {
    pub.get(
      "/slug/:slug",
      asyncHandler(async (req2, res) => {
        const doc = await spec.model.findOne({ slug: req2.params.slug, status: "published" }).populate(spec.populate || []);
        if (!doc) throw new AppError("Resource not found", 404);
        res.json({ success: true, data: doc });
      })
    );
    pub.get(
      "/",
      asyncHandler(async (_req, res) => {
        const docs = await spec.model.find({ status: "published" }).sort("sortOrder").populate(spec.populate || []);
        res.json({ success: true, data: docs });
      })
    );
  } else {
    pub.get(
      "/",
      asyncHandler(async (_req, res) => {
        const docs = await spec.model.find({ published: true }).sort("sortOrder").populate(spec.populate || []);
        res.json({ success: true, data: docs });
      })
    );
  }
  admin.use(protect);
  admin.get(
    "/",
    asyncHandler(async (req2, res) => {
      const { page = 1, limit = 50, search = "", status, sort = "-createdAt" } = req2.query;
      const filter = {};
      if (status) filter.status = status;
      if (search && spec.searchFields) {
        filter.$or = spec.searchFields.map((f) => ({ [f]: { $regex: search, $options: "i" } }));
      }
      const docs = await spec.model.find(filter).sort(String(sort)).skip((Number(page) - 1) * Number(limit)).limit(Number(limit)).populate(spec.populate || []);
      const total = await spec.model.countDocuments(filter);
      res.json({ success: true, data: docs, total });
    })
  );
  admin.get(
    "/:id",
    asyncHandler(async (req2, res) => {
      const doc = await spec.model.findById(req2.params.id).populate(spec.populate || []);
      if (!doc) throw new AppError("Resource not found", 404);
      res.json({ success: true, data: doc });
    })
  );
  admin.post(
    "/",
    asyncHandler(async (req2, res) => {
      const body = { ...req2.body };
      if (spec.slugField && !body.slug && body.name) {
        body.slug = (0, import_slugify.default)(body.name, { lower: true, strict: true });
      }
      if (body.status === "published") body.publishedAt = body.publishedAt || /* @__PURE__ */ new Date();
      const doc = await spec.model.create(body);
      res.status(201).json({ success: true, data: doc });
    })
  );
  admin.put(
    "/:id",
    asyncHandler(async (req2, res) => {
      const body = { ...req2.body };
      if (body.status === "published" && !body.publishedAt) body.publishedAt = /* @__PURE__ */ new Date();
      const doc = await spec.model.findByIdAndUpdate(req2.params.id, body, { new: true, runValidators: true });
      if (!doc) throw new AppError("Resource not found", 404);
      res.json({ success: true, data: doc });
    })
  );
  admin.delete(
    "/:id",
    asyncHandler(async (req2, res) => {
      const doc = await spec.model.findByIdAndDelete(req2.params.id);
      if (!doc) throw new AppError("Resource not found", 404);
      res.json({ success: true, data: {} });
    })
  );
  return { admin, pub };
}

// src/routes/auth.ts
var import_express2 = require("express");
var import_jsonwebtoken2 = __toESM(require("jsonwebtoken"), 1);
var router = (0, import_express2.Router)();
var signToken = (id) => import_jsonwebtoken2.default.sign({ id }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
router.post(
  "/login",
  asyncHandler(async (req2, res) => {
    const { email, password } = req2.body;
    if (!email || !password) throw new AppError("Email and password required", 400);
    const user = await User_default.findOne({ email: String(email).toLowerCase() }).select("+password");
    if (!user || !await user.comparePassword(password)) {
      throw new AppError("Invalid credentials", 401);
    }
    if (!user.active) throw new AppError("Account disabled", 401);
    const token = signToken(user._id);
    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  })
);
router.get(
  "/me",
  protect,
  asyncHandler(async (req2, res) => {
    res.json({ success: true, data: req2.user });
  })
);
router.post(
  "/change-password",
  protect,
  asyncHandler(async (req2, res) => {
    const user = await User_default.findById(req2.user._id).select("+password");
    const { currentPassword, newPassword } = req2.body;
    if (!user || !await user.comparePassword(currentPassword)) {
      throw new AppError("Current password incorrect", 401);
    }
    user.password = newPassword;
    await user.save();
    res.json({ success: true, message: "Password updated" });
  })
);
router.get(
  "/users",
  protect,
  authorize("SUPER_ADMIN", "ADMIN"),
  asyncHandler(async (_req, res) => {
    const users = await User_default.find().select("-password");
    res.json({ success: true, data: users });
  })
);
router.post(
  "/users",
  protect,
  authorize("SUPER_ADMIN", "ADMIN"),
  asyncHandler(async (req2, res) => {
    const user = await User_default.create(req2.body);
    res.status(201).json({ success: true, data: user });
  })
);
router.put(
  "/users/:id",
  protect,
  authorize("SUPER_ADMIN"),
  asyncHandler(async (req2, res) => {
    if (req2.body.password && req2.body.password.length < 6) throw new AppError("Password too short", 400);
    const user = await User_default.findByIdAndUpdate(req2.params.id, req2.body, {
      new: true,
      runValidators: true
    }).select("-password");
    if (!user) throw new AppError("User not found", 404);
    res.json({ success: true, data: user });
  })
);
router.delete(
  "/users/:id",
  protect,
  authorize("SUPER_ADMIN"),
  asyncHandler(async (req2, res) => {
    await User_default.findByIdAndDelete(req2.params.id);
    res.json({ success: true, data: {} });
  })
);
var auth_default = router;

// src/routes/pages.ts
var import_express3 = require("express");
var import_slugify2 = __toESM(require("slugify"), 1);
var router2 = (0, import_express3.Router)({ mergeParams: true });
function makeSlug(name) {
  return (0, import_slugify2.default)(name, { lower: true, strict: true });
}
router2.get(
  "/slug/:slug",
  asyncHandler(async (req2, res) => {
    const doc = await Page_default.findOne({ slug: req2.params.slug, status: "published" });
    if (!doc) throw new AppError("Page not found", 404);
    res.json({ success: true, data: doc });
  })
);
router2.get(
  "/",
  protect,
  asyncHandler(async (req2, res) => {
    const { page = 1, limit = 50, search = "", status } = req2.query;
    const filter = {};
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { slug: { $regex: search, $options: "i" } }
      ];
    }
    const docs = await Page_default.find(filter).sort("-createdAt").skip((Number(page) - 1) * Number(limit)).limit(Number(limit));
    const total = await Page_default.countDocuments(filter);
    res.json({ success: true, data: docs, total });
  })
);
router2.get(
  "/:id",
  protect,
  asyncHandler(async (req2, res) => {
    const doc = await Page_default.findById(req2.params.id);
    if (!doc) throw new AppError("Page not found", 404);
    res.json({ success: true, data: doc });
  })
);
router2.post(
  "/",
  protect,
  asyncHandler(async (req2, res) => {
    const body = { ...req2.body };
    if (!body.slug && body.name) body.slug = makeSlug(body.name);
    if (body.status === "published") body.publishedAt = body.publishedAt || /* @__PURE__ */ new Date();
    body.updatedBy = req2.user?._id;
    const doc = await Page_default.create(body);
    res.status(201).json({ success: true, data: doc });
  })
);
router2.put(
  "/:id",
  protect,
  asyncHandler(async (req2, res) => {
    const current = await Page_default.findById(req2.params.id);
    if (!current) throw new AppError("Page not found", 404);
    const body = { ...req2.body };
    body.updatedBy = req2.user?._id;
    if (body.status === "published" && !body.publishedAt) body.publishedAt = /* @__PURE__ */ new Date();
    if (body.slug && current.slug && body.slug !== current.slug) {
      const existing = await Redirect_default.findOne({ from: current.slug });
      if (!existing) {
        await Redirect_default.create({ from: current.slug, to: body.slug });
      } else {
        existing.to = body.slug;
        await existing.save();
      }
    }
    const doc = await Page_default.findByIdAndUpdate(req2.params.id, body, { new: true, runValidators: true });
    res.json({ success: true, data: doc });
  })
);
router2.delete(
  "/:id",
  protect,
  asyncHandler(async (req2, res) => {
    await Page_default.findByIdAndDelete(req2.params.id);
    res.json({ success: true, data: {} });
  })
);
var pages_default = router2;

// src/routes/public.ts
var import_express4 = require("express");
var router3 = (0, import_express4.Router)();
async function getSingleton(Model) {
  let doc = await Model.findOne();
  if (!doc) doc = await Model.create({});
  return doc;
}
router3.get(
  "/config",
  asyncHandler(async (_req, res) => {
    const site = await getSingleton(SiteSettings);
    const seo = await getSingleton(SEOSettings);
    const analytics = await getSingleton(AnalyticsSettings);
    const headerMenu = await Menu_default.findOne({ location: "header" });
    const footerMenus = await Menu_default.find({ location: { $ne: "header" } });
    res.json({
      success: true,
      data: {
        site,
        seo,
        analytics: {
          googleAnalytics: analytics.googleAnalytics,
          googleTagManager: analytics.googleTagManager,
          microsoftClarity: analytics.microsoftClarity,
          consent: analytics.consent
        },
        headerMenu,
        footerMenus
      }
    });
  })
);
var public_default = router3;

// src/routes/menus.ts
var import_express5 = require("express");
var router4 = (0, import_express5.Router)();
router4.get(
  "/",
  protect,
  asyncHandler(async (_req, res) => {
    const menus = await Menu_default.find().sort("location");
    res.json({ success: true, data: menus });
  })
);
router4.get(
  "/:location",
  protect,
  asyncHandler(async (req2, res) => {
    const doc = await Menu_default.findOne({ location: req2.params.location });
    if (!doc) throw new AppError("Menu not found", 404);
    res.json({ success: true, data: doc });
  })
);
router4.post(
  "/",
  protect,
  asyncHandler(async (req2, res) => {
    const doc = await Menu_default.create(req2.body);
    res.status(201).json({ success: true, data: doc });
  })
);
router4.put(
  "/:location",
  protect,
  asyncHandler(async (req2, res) => {
    let doc = await Menu_default.findOne({ location: req2.params.location });
    if (!doc) {
      doc = await Menu_default.create({
        name: req2.body.name || req2.params.location,
        location: req2.params.location,
        items: req2.body.items || []
      });
    } else {
      doc.name = req2.body.name || doc.name;
      doc.items = req2.body.items || doc.items;
      await doc.save();
    }
    res.json({ success: true, data: doc });
  })
);
router4.delete(
  "/:id",
  protect,
  asyncHandler(async (req2, res) => {
    await Menu_default.findByIdAndDelete(req2.params.id);
    res.json({ success: true, data: {} });
  })
);
var menus_default = router4;

// src/routes/redirects.ts
var import_express6 = require("express");
var router5 = (0, import_express6.Router)();
router5.get(
  "/resolve/:from",
  asyncHandler(async (req2, res) => {
    const doc = await Redirect_default.findOne({ from: req2.params.from, active: true });
    res.json({ success: true, data: doc });
  })
);
router5.use(protect);
router5.get(
  "/",
  asyncHandler(async (_req, res) => {
    const docs = await Redirect_default.find().sort("-createdAt");
    res.json({ success: true, data: docs });
  })
);
router5.post(
  "/",
  asyncHandler(async (req2, res) => {
    const doc = await Redirect_default.create(req2.body);
    res.status(201).json({ success: true, data: doc });
  })
);
router5.put(
  "/:id",
  asyncHandler(async (req2, res) => {
    const doc = await Redirect_default.findByIdAndUpdate(req2.params.id, req2.body, {
      new: true,
      runValidators: true
    });
    if (!doc) throw new AppError("Redirect not found", 404);
    res.json({ success: true, data: doc });
  })
);
router5.delete(
  "/:id",
  asyncHandler(async (req2, res) => {
    await Redirect_default.findByIdAndDelete(req2.params.id);
    res.json({ success: true, data: {} });
  })
);
var redirects_default = router5;

// src/routes/settings.ts
var import_express7 = require("express");

// src/models/Enquiry.ts
var import_mongoose17 = __toESM(require("mongoose"), 1);
var enquirySchema = new import_mongoose17.Schema(
  {
    name: { type: String, required: true },
    email: String,
    phone: String,
    whatsapp: String,
    course: String,
    language: String,
    exam: String,
    location: String,
    message: String,
    sourcePage: String,
    status: {
      type: String,
      enum: ["New", "Contacted", "Qualified", "Closed", "Spam"],
      default: "New",
      index: true
    }
  },
  { timestamps: true }
);
enquirySchema.index({ status: 1, createdAt: -1 });
var Enquiry = import_mongoose17.default.models.Enquiry || import_mongoose17.default.model("Enquiry", enquirySchema);
var Enquiry_default = Enquiry;

// src/models/Media.ts
var import_mongoose18 = __toESM(require("mongoose"), 1);
var mediaSchema = new import_mongoose18.Schema(
  {
    filename: { type: String, required: true },
    originalName: String,
    url: { type: String, required: true },
    mimeType: String,
    size: Number,
    width: Number,
    height: Number,
    alt: String,
    title: String,
    caption: String,
    description: String,
    provider: { type: String, default: "local" },
    uploadedBy: { type: import_mongoose18.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);
mediaSchema.index({ filename: "text", title: "text", alt: "text" });
var Media = import_mongoose18.default.models.Media || import_mongoose18.default.model("Media", mediaSchema);
var Media_default = Media;

// src/routes/settings.ts
var router6 = (0, import_express7.Router)();
async function getSingleton2(Model) {
  let doc = await Model.findOne();
  if (!doc) doc = await Model.create({});
  return doc;
}
router6.get(
  "/public",
  asyncHandler(async (_req, res) => {
    const site = await getSingleton2(SiteSettings);
    const seo = await getSingleton2(SEOSettings);
    const analytics = await getSingleton2(AnalyticsSettings);
    res.json({
      success: true,
      data: {
        site,
        seo,
        analytics: {
          googleAnalytics: analytics.googleAnalytics,
          googleTagManager: analytics.googleTagManager,
          microsoftClarity: analytics.microsoftClarity,
          googleSearchConsole: analytics.googleSearchConsole ? !!analytics.googleSearchConsole.verification : false,
          bingWebmaster: analytics.bingWebmaster ? !!analytics.bingWebmaster.verification : false,
          consent: analytics.consent
        }
      }
    });
  })
);
router6.use(protect);
router6.get(
  "/site",
  asyncHandler(async (_req, res) => {
    res.json({ success: true, data: await getSingleton2(SiteSettings) });
  })
);
router6.put(
  "/site",
  authorize("SUPER_ADMIN"),
  asyncHandler(async (req2, res) => {
    const doc = await getSingleton2(SiteSettings);
    Object.assign(doc, req2.body, { updatedBy: req2.user?._id });
    await doc.save();
    res.json({ success: true, data: doc });
  })
);
router6.get(
  "/seo",
  asyncHandler(async (_req, res) => {
    res.json({ success: true, data: await getSingleton2(SEOSettings) });
  })
);
router6.put(
  "/seo",
  authorize("SUPER_ADMIN", "ADMIN"),
  asyncHandler(async (req2, res) => {
    const doc = await getSingleton2(SEOSettings);
    Object.assign(doc, req2.body, { updatedBy: req2.user?._id });
    await doc.save();
    res.json({ success: true, data: doc });
  })
);
router6.get(
  "/analytics",
  asyncHandler(async (_req, res) => {
    res.json({ success: true, data: await getSingleton2(AnalyticsSettings) });
  })
);
router6.put(
  "/analytics",
  authorize("SUPER_ADMIN"),
  asyncHandler(async (req2, res) => {
    const doc = await getSingleton2(AnalyticsSettings);
    Object.assign(doc, req2.body, { updatedBy: req2.user?._id });
    await doc.save();
    res.json({ success: true, data: doc });
  })
);
router6.get(
  "/analytics/status",
  asyncHandler(async (_req, res) => {
    const a = await getSingleton2(AnalyticsSettings);
    res.json({
      success: true,
      data: {
        googleAnalytics: a.googleAnalytics.enabled && a.googleAnalytics.measurementId ? "Enabled" : "Disabled",
        googleTagManager: a.googleTagManager.enabled && a.googleTagManager.containerId ? "Enabled" : "Disabled",
        microsoftClarity: a.microsoftClarity.enabled && a.microsoftClarity.projectId ? "Enabled" : "Disabled",
        googleSearchConsole: a.googleSearchConsole && a.googleSearchConsole.verification ? "Configured" : "Not configured",
        bingWebmaster: a.bingWebmaster && a.bingWebmaster.verification ? "Configured" : "Not configured"
      }
    });
  })
);
router6.get(
  "/seo/dashboard",
  asyncHandler(async (_req, res) => {
    const [pages, pagesNoTitle, pagesNoDesc, pagesNoSeo, languages, courses, exams, articles, media, mediaNoAlt, redirects, noindex] = await Promise.all([
      Page_default.countDocuments(),
      Page_default.countDocuments({ $or: [{ "seo.title": { $in: [null, ""] } }, { "seo.title": { $exists: false } }] }),
      Page_default.countDocuments({ $or: [{ "seo.description": { $in: [null, ""] } }, { "seo.description": { $exists: false } }] }),
      Page_default.countDocuments({ seo: { $exists: false } }),
      Language_default.countDocuments(),
      Course_default.countDocuments(),
      Exam_default.countDocuments(),
      Article_default.countDocuments({ status: "published" }),
      Media_default.countDocuments(),
      Media_default.countDocuments({ $or: [{ alt: { $in: [null, ""] } }, { alt: { $exists: false } }] }),
      Redirect_default.countDocuments(),
      Page_default.countDocuments({ "seo.noindex": true })
    ]);
    res.json({
      success: true,
      data: {
        pages,
        pagesMissingSeoTitle: pagesNoTitle,
        pagesMissingDescription: pagesNoDesc,
        pagesMissingSeo: pagesNoSeo,
        languages,
        courses,
        exams,
        articles,
        media,
        mediaMissingAlt: mediaNoAlt,
        redirects,
        noindexPages: noindex
      }
    });
  })
);
router6.get(
  "/dashboard",
  asyncHandler(async (_req, res) => {
    const [pageCounts, languages, courses, exams, articles, testimonials, gallery, enquiries, faqs, menus, users] = await Promise.all([
      Page_default.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Language_default.countDocuments(),
      Course_default.countDocuments(),
      Exam_default.countDocuments(),
      Article_default.countDocuments(),
      (await Promise.resolve().then(() => (init_Testimonial(), Testimonial_exports))).default.countDocuments(),
      GalleryItem.countDocuments(),
      Enquiry_default.countDocuments(),
      FAQ_default.countDocuments(),
      Menu_default.countDocuments(),
      User_default.countDocuments()
    ]);
    res.json({
      success: true,
      data: {
        pageStatusCounts: pageCounts,
        totalPages: pageCounts.reduce((a, b) => a + b.count, 0),
        languages,
        courses,
        exams,
        articles,
        testimonials,
        gallery,
        enquiries,
        faqs,
        menus,
        users
      }
    });
  })
);
var settings_default = router6;

// src/routes/media.ts
var import_express8 = require("express");
var import_multer = __toESM(require("multer"), 1);

// src/utils/storage.ts
var import_fs = __toESM(require("fs"), 1);
var import_path = __toESM(require("path"), 1);
var import_crypto = __toESM(require("crypto"), 1);
var uploadDir = import_path.default.resolve(process.cwd(), "public/uploads");
function ensureLocalDir() {
  import_fs.default.mkdirSync(uploadDir, { recursive: true });
}
var LocalStorage = class {
  async save(file) {
    ensureLocalDir();
    const ext = import_path.default.extname(file.originalname) || ".bin";
    const base = import_path.default.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, "-");
    const filename = `${base}-${import_crypto.default.randomBytes(4).toString("hex")}${ext}`;
    import_fs.default.writeFileSync(import_path.default.join(uploadDir, filename), file.buffer);
    const url = `${config.media.publicUrl || `${config.apiUrl}/uploads`}/${filename}`;
    return { url, provider: "local", filename, size: file.buffer.length };
  }
};
var CloudinaryStorage = class {
  cloudinary;
  constructor() {
    const req = eval("require");
    const cloudinary = req("cloudinary").v2;
    cloudinary.config({
      cloud_name: config.media.key,
      api_key: config.media.bucket || "",
      api_secret: config.media.secret
    });
    this.cloudinary = cloudinary;
  }
  async save(file) {
    return new Promise((resolve, reject) => {
      const stream = this.cloudinary.uploader.upload_stream({ folder: "nile" }, (error, result) => {
        if (error) return reject(error);
        resolve({ url: result.secure_url, provider: "cloudinary", filename: result.public_id });
      });
      stream.end(file.buffer);
    });
  }
};
var S3Storage = class {
  async save() {
    throw new Error(
      "S3 storage requires @aws-sdk/client-s3 to be configured. Implement upload using MEDIA_STORAGE_KEY/SECRET/BUCKET."
    );
  }
};
function getStorage() {
  const provider = config.media.provider;
  if (provider === "cloudinary") return new CloudinaryStorage();
  if (provider === "s3") return new S3Storage();
  return new LocalStorage();
}

// src/routes/media.ts
var router7 = (0, import_express8.Router)();
var upload = (0, import_multer.default)({ storage: import_multer.default.memoryStorage(), limits: { fileSize: 20 * 1024 * 1024 } });
router7.use(protect);
router7.get(
  "/",
  asyncHandler(async (req2, res) => {
    const { page = 1, limit = 40, search = "", type } = req2.query;
    const filter = {};
    if (search) {
      filter.$or = [
        { filename: { $regex: search, $options: "i" } },
        { title: { $regex: search, $options: "i" } },
        { alt: { $regex: search, $options: "i" } }
      ];
    }
    if (type) filter.mimeType = { $regex: `^${type}` };
    const docs = await Media_default.find(filter).sort("-createdAt").skip((Number(page) - 1) * Number(limit)).limit(Number(limit));
    const total = await Media_default.countDocuments(filter);
    res.json({ success: true, data: docs, total });
  })
);
router7.post(
  "/upload",
  upload.single("file"),
  asyncHandler(async (req2, res) => {
    if (!req2.file) throw new AppError("No file uploaded", 400);
    const stored = await getStorage().save(req2.file);
    const doc = await Media_default.create({
      filename: stored.filename,
      originalName: req2.file.originalname,
      url: stored.url,
      mimeType: req2.file.mimetype,
      size: stored.size || req2.file.size,
      provider: stored.provider,
      alt: req2.body.alt || "",
      title: req2.body.title || "",
      caption: req2.body.caption || "",
      description: req2.body.description || "",
      uploadedBy: req2.user?._id
    });
    res.status(201).json({ success: true, data: doc });
  })
);
router7.put(
  "/:id",
  asyncHandler(async (req2, res) => {
    const doc = await Media_default.findByIdAndUpdate(req2.params.id, req2.body, {
      new: true,
      runValidators: true
    });
    if (!doc) throw new AppError("Media not found", 404);
    res.json({ success: true, data: doc });
  })
);
router7.delete(
  "/:id",
  asyncHandler(async (req2, res) => {
    const doc = await Media_default.findByIdAndDelete(req2.params.id);
    if (!doc) throw new AppError("Media not found", 404);
    res.json({ success: true, data: {} });
  })
);
var media_default = router7;

// src/routes/enquiries.ts
var import_express9 = require("express");

// src/utils/mailer.ts
var import_nodemailer = __toESM(require("nodemailer"), 1);
var BRAND = {
  primary: "#A7FF37",
  dark: "#1c1c1c",
  text: "#555555",
  muted: "#8a8a8a",
  hairline: "#e6e6e6",
  surface: "#f7f7f7"
};
var MAIL_FROM = process.env.SMTP_FROM || process.env.SMTP_USER || "";
var NOTIFY_EMAIL = process.env.ENQUIRY_NOTIFY_EMAIL || "";
var transporter = null;
function isMailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}
function getMailer() {
  if (!isMailConfigured()) {
    throw new Error("SMTP is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS");
  }
  if (!transporter) {
    transporter = import_nodemailer.default.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: (process.env.SMTP_SECURE || "true") !== "false",
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });
  }
  return transporter;
}
function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );
}
function detailRows(e) {
  const rows = [
    ["Name", e.name || ""],
    ["Email", e.email || ""],
    ["Phone", e.phone || ""],
    ["WhatsApp", e.whatsapp || ""],
    ["Course / Service", e.course || ""],
    ["Language", e.language || ""],
    ["Exam", e.exam || ""],
    ["Location", e.location || ""],
    ["Page", e.sourcePage || ""]
  ];
  return rows.filter(([, v]) => String(v).trim() !== "");
}
function formattedDate(d) {
  const date = d ? new Date(d) : /* @__PURE__ */ new Date();
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function enquiryEmailHtml(e) {
  const rows = detailRows(e).map(
    ([label, value]) => `
        <tr>
          <td style="padding:10px 16px 10px 0;border-bottom:1px solid ${BRAND.hairline};color:${BRAND.muted};font:600 12px/1.4 Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:.06em;white-space:nowrap;vertical-align:top;">${escapeHtml(
      label
    )}</td>
          <td style="padding:10px 0;border-bottom:1px solid ${BRAND.hairline};color:${BRAND.dark};font:400 15px/1.5 Arial,Helvetica,sans-serif;">${escapeHtml(
      value
    )}</td>
        </tr>`
  ).join("");
  const message = e.message ? `
      <tr><td colspan="2" style="padding-top:24px;">
        <div style="color:${BRAND.muted};font:600 12px/1.4 Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px;">Message</div>
        <div style="background:${BRAND.surface};border-left:3px solid ${BRAND.primary};border-radius:0 6px 6px 0;padding:14px 16px;color:${BRAND.text};font:400 15px/1.6 Arial,Helvetica,sans-serif;white-space:pre-wrap;">${escapeHtml(
    e.message
  )}</div>
      </td></tr>` : "";
  const reply = e.email ? `<a href="mailto:${escapeHtml(e.email)}" style="display:inline-block;background:${BRAND.primary};color:${BRAND.dark};text-decoration:none;padding:11px 22px;border-radius:6px;font:700 14px/1 Arial,Helvetica,sans-serif;">Reply to ${escapeHtml(
    e.name || "sender"
  )}</a>` : "";
  const call = e.phone ? `<a href="tel:${escapeHtml(String(e.phone).replace(/[^\d+]/g, ""))}" style="display:inline-block;background:${BRAND.dark};color:#ffffff;text-decoration:none;padding:11px 22px;border-radius:6px;font:700 14px/1 Arial,Helvetica,sans-serif;margin-left:8px;">Call ${escapeHtml(
    e.phone
  )}</a>` : "";
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>New website enquiry</title>
  </head>
  <body style="margin:0;padding:0;background:${BRAND.surface};">
    <!-- Preheader: shows in the inbox list next to the subject -->
    <div style="display:none;max-height:0;overflow:hidden;">New enquiry from ${escapeHtml(
    e.name || "a website visitor"
  )} &mdash; ${escapeHtml(e.course || e.language || "general")}</div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.surface};padding:32px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:92%;background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.08);">

            <!-- Header -->
            <tr>
              <td style="background:${BRAND.dark};padding:22px 28px;">
                <div style="color:${BRAND.primary};font:800 20px/1.1 Arial,Helvetica,sans-serif;letter-spacing:-.01em;">NILE</div>
                <div style="color:#bdbdbd;font:400 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;margin-top:4px;">Institute of Languages &amp; Education</div>
              </td>
            </tr>

            <!-- Title -->
            <tr>
              <td style="padding:28px 28px 0;">
                <h1 style="margin:0;color:${BRAND.dark};font:700 22px/1.25 Arial,Helvetica,sans-serif;">New website enquiry</h1>
                <p style="margin:8px 0 0;color:${BRAND.muted};font:400 14px/1.5 Arial,Helvetica,sans-serif;">Received ${escapeHtml(
    formattedDate(e.createdAt)
  )}</p>
              </td>
            </tr>

            <!-- Details -->
            <tr>
              <td style="padding:20px 28px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}${message}</table>
              </td>
            </tr>

            ${reply || call ? `<tr><td style="padding:28px 28px 0;">${reply}${call}</td></tr>` : ""}

            <!-- Footer -->
            <tr>
              <td style="padding:28px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${BRAND.hairline};padding-top:18px;">
                  <tr>
                    <td style="color:${BRAND.muted};font:400 12px/1.6 Arial,Helvetica,sans-serif;">
                      Nile Institute of Languages and Education<br />
                      #38/1A, 9th Main, Malleshpalya, Bangalore, Karnataka. 560075. India<br />
                      <a href="tel:08049598416" style="color:${BRAND.text};text-decoration:none;">08049598416</a> &nbsp;\xB7&nbsp;
                      <a href="mailto:nile.blr@gmail.com" style="color:${BRAND.text};text-decoration:none;">nile.blr@gmail.com</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
function enquiryEmailText(e) {
  const lines = detailRows(e).map(([k, v]) => `${k}: ${v}`);
  if (e.message) lines.push("", "Message:", e.message);
  return [
    "New website enquiry",
    `Received ${formattedDate(e.createdAt)}`,
    "",
    ...lines,
    "",
    "--",
    "Nile Institute of Languages and Education",
    "#38/1A, 9th Main, Malleshpalya, Bangalore, Karnataka. 560075. India",
    "08049598416 \xB7 nile.blr@gmail.com"
  ].join("\n");
}
async function sendEnquiryNotification(enquiry) {
  if (!isMailConfigured() || !NOTIFY_EMAIL) {
    console.warn(
      `[mail] skipped: configured=${isMailConfigured()} recipient=${NOTIFY_EMAIL || "(unset)"}`
    );
    return;
  }
  try {
    const info = await getMailer().sendMail({
      from: MAIL_FROM,
      to: NOTIFY_EMAIL.split(",").map((s) => s.trim()).filter(Boolean),
      replyTo: enquiry.email || void 0,
      subject: `New enquiry from ${enquiry.name || "website visitor"}`,
      text: enquiryEmailText(enquiry),
      html: enquiryEmailHtml(enquiry)
    });
    console.log(`[mail] sent to ${NOTIFY_EMAIL} :: ${info.response} :: ${info.messageId}`);
  } catch (err) {
    console.error(`[mail] FAILED to ${NOTIFY_EMAIL} :: ${err?.message || err}`);
  }
}

// src/routes/enquiries.ts
var router8 = (0, import_express9.Router)();
router8.post(
  "/",
  asyncHandler(async (req2, res) => {
    const { name, email, phone, whatsapp, course, language, exam, location, message, sourcePage } = req2.body;
    if (!name || !email && !phone) {
      throw new AppError("Name and (email or phone) are required", 400);
    }
    const doc = await Enquiry_default.create({
      name,
      email,
      phone,
      whatsapp,
      course,
      language,
      exam,
      location,
      message,
      sourcePage,
      status: "New"
    });
    await sendEnquiryNotification({
      name,
      email,
      phone,
      whatsapp,
      course,
      language,
      exam,
      location,
      message,
      sourcePage
    });
    res.status(201).json({ success: true, data: doc });
  })
);
router8.use(protect);
router8.get(
  "/",
  asyncHandler(async (req2, res) => {
    const { page = 1, limit = 50, status, search } = req2.query;
    const filter = {};
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } }
      ];
    }
    const docs = await Enquiry_default.find(filter).sort("-createdAt").skip((Number(page) - 1) * Number(limit)).limit(Number(limit));
    const total = await Enquiry_default.countDocuments(filter);
    res.json({ success: true, data: docs, total });
  })
);
router8.get(
  "/:id",
  asyncHandler(async (req2, res) => {
    const doc = await Enquiry_default.findById(req2.params.id);
    if (!doc) throw new AppError("Enquiry not found", 404);
    res.json({ success: true, data: doc });
  })
);
router8.put(
  "/:id",
  asyncHandler(async (req2, res) => {
    const doc = await Enquiry_default.findByIdAndUpdate(req2.params.id, req2.body, { new: true, runValidators: true });
    if (!doc) throw new AppError("Enquiry not found", 404);
    res.json({ success: true, data: doc });
  })
);
router8.delete(
  "/:id",
  asyncHandler(async (req2, res) => {
    await Enquiry_default.findByIdAndDelete(req2.params.id);
    res.json({ success: true, data: {} });
  })
);
var enquiries_default = router8;

// src/app.ts
var app = (0, import_express10.default)();
app.set("trust proxy", 1);
app.use(
  (0, import_helmet.default)({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" }
  })
);
app.use(
  (0, import_cors.default)({
    origin: config.clientUrl.split(",").map((s) => s.trim()),
    credentials: true
  })
);
app.use(import_express10.default.json({ limit: "2mb" }));
app.use(import_express10.default.urlencoded({ extended: true }));
app.use("/uploads", import_express10.default.static(import_path2.default.resolve(process.cwd(), "public/uploads")));
if (config.env !== "production") {
  app.use((0, import_morgan.default)("dev"));
}
var apiLimiter = (0, import_express_rate_limit.default)({
  windowMs: 15 * 60 * 1e3,
  max: 1e3,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, please try again later." }
});
app.use("/api", apiLimiter);
app.get("/", (_req, res) => res.json({ success: true, service: "Nile CMS API", version: "1.0.0" }));
app.get("/api/health", (_req, res) => res.json({ success: true, status: "ok" }));
app.get(
  "/api/pages",
  asyncHandler(async (_req, res) => {
    const docs = await Page_default.find({ status: "published" }).sort("-updatedAt");
    res.json({ success: true, data: docs, total: docs.length });
  })
);
app.use("/api/public", public_default);
app.use("/api/pages", pages_default);
app.use("/api/languages", buildResource({ model: Language_default, withSlug: true, searchFields: ["name"], populate: ["relatedCourses", "relatedExams"] }).pub);
app.use("/api/courses", buildResource({ model: Course_default, withSlug: true, searchFields: ["name"] }).pub);
app.use("/api/exams", buildResource({ model: Exam_default, withSlug: true, searchFields: ["name"] }).pub);
app.use("/api/testimonials", buildResource({ model: Testimonial_default }).pub);
app.use("/api/gallery", buildResource({ model: GalleryItem }).pub);
app.use("/api/faqs", buildResource({ model: FAQ_default }).pub);
app.use("/api/articles", buildResource({ model: Article, withSlug: true, searchFields: ["title"] }).pub);
app.use("/api/locations", buildResource({ model: Location_default, withSlug: true, searchFields: ["name"] }).pub);
app.get("/api/search", async (req2, res) => {
  const q = String(req2.query.q || "");
  if (!q) return res.json({ success: true, data: [] });
  const regex = { $regex: q, $options: "i" };
  const [pages, languages, courses, exams, articles] = await Promise.all([
    Page_default.find({ status: "published", $or: [{ name: regex }, { pageTitle: regex }] }).select("name slug"),
    Language_default.find({ status: "published", $or: [{ name: regex }, { description: regex }] }).select("name slug category"),
    Course_default.find({ status: "published", $or: [{ name: regex }, { description: regex }] }).select("name slug category"),
    Exam_default.find({ status: "published", $or: [{ name: regex }, { description: regex }] }).select("name slug"),
    Article.find({ status: "published", $or: [{ title: regex }, { excerpt: regex }] }).select("title slug")
  ]);
  res.json({
    success: true,
    data: [
      ...pages.map((p) => ({ type: "page", title: p.name, url: `/${p.slug}`, path: `/${p.slug}` })),
      ...languages.map((l) => ({ type: "language", title: l.name, url: `/${l.slug}`, path: `/${l.slug}`, category: l.category })),
      ...courses.map((c) => ({ type: "course", title: c.name, url: `/courses/${c.slug}`, path: `/courses/${c.slug}` })),
      ...exams.map((e) => ({ type: "exam", title: e.name, url: `/exams/${e.slug}`, path: `/exams/${e.slug}` })),
      ...articles.map((a) => ({ type: "article", title: a.title, url: `/blog/${a.slug}`, path: `/blog/${a.slug}` }))
    ]
  });
});
app.get("/api/site", async (_req, res) => {
  const g = async (M) => await M.findOne() || await M.create({});
  const [site, seo, analytics] = await Promise.all([g(SiteSettings), g(SEOSettings), g(AnalyticsSettings)]);
  res.json({ success: true, data: { site, seo, analytics } });
});
app.get(
  "/api/menu/:location",
  asyncHandler(async (req2, res) => {
    const menu = await Menu_default.findOne({ location: req2.params.location });
    if (!menu) throw new AppError("Menu not found", 404);
    res.json({ success: true, data: menu });
  })
);
app.get(
  "/api/redirects",
  asyncHandler(async (_req, res) => {
    const docs = await Redirect_default.find({ active: { $ne: false } });
    res.json({ success: true, data: docs });
  })
);
app.use("/api/enquiries", enquiries_default);
app.use("/api/auth", auth_default);
app.use("/api/admin/media", media_default);
app.use("/api/admin/pages", pages_default);
app.use("/api/admin/languages", buildResource({ model: Language_default, withSlug: true, slugField: true, searchFields: ["name"] }).admin);
app.use("/api/admin/courses", buildResource({ model: Course_default, withSlug: true, slugField: true, searchFields: ["name"] }).admin);
app.use("/api/admin/exams", buildResource({ model: Exam_default, withSlug: true, slugField: true, searchFields: ["name"] }).admin);
app.use("/api/admin/testimonials", buildResource({ model: Testimonial_default, searchFields: ["name"] }).admin);
app.use("/api/admin/gallery", buildResource({ model: GalleryItem, searchFields: ["title"] }).admin);
app.use("/api/admin/faqs", buildResource({ model: FAQ_default, searchFields: ["question"] }).admin);
app.use("/api/admin/articles", buildResource({ model: Article, withSlug: true, slugField: true, searchFields: ["title"] }).admin);
app.use("/api/admin/authors", buildResource({ model: Author, withSlug: true, slugField: true, searchFields: ["name"] }).admin);
app.use("/api/admin/categories", buildResource({ model: Category, withSlug: true, slugField: true, searchFields: ["name"] }).admin);
app.use("/api/admin/locations", buildResource({ model: Location_default, withSlug: true, slugField: true, searchFields: ["name"] }).admin);
app.use("/api/admin/menus", menus_default);
app.use("/api/admin/sections", buildResource({ model: Section_default, searchFields: ["name"] }).admin);
app.use("/api/admin/enquiries", enquiries_default);
app.use("/api/admin/redirects", redirects_default);
app.use("/api/admin/settings", settings_default);
app.use(notFound);
app.use(errorHandler);
var app_default = app;

// src/bootstrap.ts
var DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@nileblr.com";
var DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "ChangeMe123!";
var HEADER_MENU_ITEMS = [
  { label: "Home", url: "/", order: 0, visible: true },
  { label: "About us", url: "/about-us", order: 1, visible: true },
  {
    label: "Courses",
    url: "#",
    order: 2,
    visible: true,
    isDropdown: true,
    children: [
      { label: "Online Classes", url: "/online-classes", order: 0, visible: true },
      { label: "Academics", url: "/academics", order: 1, visible: true },
      { label: "Courses Offered", url: "/courses-offered", order: 2, visible: true },
      { label: "Indian Languages", url: "/indian-languages", order: 3, visible: true },
      { label: "Foreign Languages", url: "/foreign-languages", order: 4, visible: true },
      { label: "IT Courses", url: "/it-courses", order: 5, visible: true },
      { label: "Corporate Training", url: "/corporate-training", order: 6, visible: true },
      { label: "IELTS", url: "/ielts", order: 7, visible: true }
    ]
  },
  { label: "Language Translation", url: "/language-translation", order: 3, visible: true },
  { label: "Enquiry", url: "/enquiry", order: 4, visible: true },
  { label: "FAQ", url: "/faq", order: 5, visible: true },
  {
    label: "Gallery",
    url: "#",
    order: 6,
    visible: true,
    isDropdown: true,
    children: [
      { label: "Photo Gallery", url: "/gallery", order: 0, visible: true },
      { label: "Video Gallery", url: "/video-gallery", order: 1, visible: true }
    ]
  },
  { label: "Clientele", url: "/clientele", order: 7, visible: true },
  { label: "Contact", url: "/contact", order: 8, visible: true }
];
async function ensureDefaults() {
  const adminCount = await User_default.countDocuments({ role: "SUPER_ADMIN" });
  if (adminCount === 0) {
    await User_default.create({
      name: "Administrator",
      email: DEFAULT_ADMIN_EMAIL,
      password: DEFAULT_ADMIN_PASSWORD,
      role: "SUPER_ADMIN"
    });
    console.log(`Created default SUPER_ADMIN: ${DEFAULT_ADMIN_EMAIL}`);
  }
  if (!await SiteSettings.findOne()) {
    await SiteSettings.create({
      businessName: "Nile Institute of Languages & Education",
      tagline: "Institute of Languages & Education",
      email: "nile.blr@gmail.com",
      phone: "080-49598416",
      mobile: "9019891318",
      address: "Malleshpalya, Bangalore, Karnataka",
      city: "Bangalore",
      state: "Karnataka",
      country: "India",
      pin: "560075",
      social: {
        facebook: "https://www.facebook.com/NILE-Institute-of-Languages-and-Education-219830574702887/",
        youtube: "https://www.youtube.com/channel/UCLwKSP73qeIOyk9Qz5WFBhQ"
      },
      copyright: "\xA9 Nile Institute of Languages & Education",
      defaultSeoTitle: "Nile \u2014 Institute of Languages & Education | Bangalore",
      defaultSeoDescription: "Nile Institute of Languages & Education offers language training, translation, corporate training, and exam preparation in Bangalore."
    });
  }
  if (!await SEOSettings.findOne()) {
    await SEOSettings.create({
      organizationName: "Nile Institute of Languages & Education",
      organizationUrl: "https://nileblr.com",
      schemaEnabled: true,
      defaultSchemaType: "EducationalOrganization"
    });
  }
  if (!await AnalyticsSettings.findOne()) {
    await AnalyticsSettings.create({
      googleAnalytics: { enabled: false, measurementId: "" },
      googleTagManager: { enabled: false, containerId: "" },
      microsoftClarity: { enabled: false, projectId: "" },
      googleSearchConsole: { verification: "" },
      bingWebmaster: { verification: "" },
      consent: { enabled: true, analyticsDefault: "not-set" }
    });
  }
  if (!await Menu_default.findOne({ location: "header" })) {
    await Menu_default.create({ name: "Main Navigation", location: "header", items: HEADER_MENU_ITEMS });
  }
  for (const loc of ["footer", "footer_column_2", "footer_column_3"]) {
    if (!await Menu_default.findOne({ location: loc })) {
      await Menu_default.create({ name: loc, location: loc, items: [] });
    }
  }
}

// api/index.ts
var ready = null;
function init() {
  if (!ready) {
    ready = (async () => {
      import_mongoose19.default.set("bufferCommands", true);
      await import_mongoose19.default.connect(process.env.MONGODB_URI || config.mongoUri, {
        serverSelectionTimeoutMS: 15e3
      });
      await ensureDefaults();
    })().catch((e) => {
      ready = null;
      throw e;
    });
  }
  return ready;
}
async function handler(req2, res) {
  try {
    await init();
  } catch (e) {
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ success: false, message: "Database unavailable: " + e.message }));
  }
  return app_default(req2, res);
}
