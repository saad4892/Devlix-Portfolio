import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function loadEnv() {
  let loaded = false;
  for (const name of [".env.local", ".env"]) {
    try {
      const raw = readFileSync(join(root, name), "utf8");
      for (const line of raw.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const idx = trimmed.indexOf("=");
        if (idx === -1) continue;
        const key = trimmed.slice(0, idx).trim();
        const value = trimmed.slice(idx + 1).trim();
        if (!process.env[key]) process.env[key] = value;
      }
      loaded = true;
    } catch {
      /* try next */
    }
  }
  if (!loaded) {
    console.warn("Could not read .env.local or .env");
  }
}

loadEnv();

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI missing");
  process.exit(1);
}

const AdminUserSchema = new mongoose.Schema(
  {
    email: { type: String, unique: true },
    passwordHash: String,
    name: String,
  },
  { timestamps: true }
);

const SiteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    logoUrl: String,
    email: String,
    phone: String,
    address: String,
    hours: String,
    footerText: String,
    copyrightText: String,
    footerLogoUrl: String,
    socials: Object,
    navLinks: Array,
    footerLinks: Array,
  },
  { timestamps: true }
);

const HomeSectionSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true },
    data: Object,
  },
  { timestamps: true }
);

const ServiceSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true },
    title: String,
    description: String,
    icon: String,
    heroImage: String,
    introImage: String,
    whyImage: String,
    intro: String,
    whyTitle: String,
    whyPoints: [String],
    capabilities: Array,
    process: Array,
    faqs: Array,
    order: Number,
    published: Boolean,
  },
  { timestamps: true }
);

const PackageSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    monthly: Number,
    weekly: Number,
    features: [String],
    featured: Boolean,
    ctaLabel: String,
    ctaHref: String,
    order: Number,
    published: Boolean,
  },
  { timestamps: true }
);

const BlogSchema = new mongoose.Schema(
  {
    title: String,
    slug: { type: String, unique: true },
    excerpt: String,
    content: String,
    image: String,
    date: String,
    published: Boolean,
    order: Number,
  },
  { timestamps: true }
);

const ReviewSchema = new mongoose.Schema(
  {
    quote: String,
    name: String,
    role: String,
    image: String,
    order: Number,
    published: Boolean,
  },
  { timestamps: true }
);

const CmsPageSchema = new mongoose.Schema(
  {
    title: String,
    slug: { type: String, unique: true },
    excerpt: String,
    image: String,
    content: String,
    published: Boolean,
  },
  { timestamps: true }
);

const PortfolioCategorySchema = new mongoose.Schema(
  {
    name: { type: String, unique: true },
    order: Number,
  },
  { timestamps: true }
);

const PortfolioSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true },
    title: String,
    category: String,
    meta: String,
    year: String,
    image: String,
    heroImage: String,
    description: String,
    overview: String,
    clientName: String,
    clientReview: String,
    deadline: String,
    completedAt: String,
    liveLink: String,
    technologies: [String],
    gallery: [String],
    contentBlocks: [
      {
        eyebrow: String,
        title: String,
        body: String,
        meta: String,
        image: String,
        imageSide: { type: String, enum: ["left", "right"], default: "right" },
        list: [String],
      },
    ],
    gallerySection: {
      eyebrow: String,
      title: String,
      items: [
        {
          number: String,
          title: String,
          description: String,
          image: String,
          imageSide: { type: String, enum: ["left", "right"], default: "right" },
        },
      ],
    },
    factsSection: {
      eyebrow: String,
      title: String,
      image: String,
      imageSide: { type: String, enum: ["left", "right"], default: "left" },
      items: [String],
    },
    order: Number,
    published: Boolean,
    featuredOnHome: Boolean,
  },
  { timestamps: true }
);

const AdminUser = mongoose.models.AdminUser || mongoose.model("AdminUser", AdminUserSchema);
const SiteSettings = mongoose.models.SiteSettings || mongoose.model("SiteSettings", SiteSettingsSchema);
const HomeSection = mongoose.models.HomeSection || mongoose.model("HomeSection", HomeSectionSchema);
const Service = mongoose.models.Service || mongoose.model("Service", ServiceSchema);
const PackagePlan = mongoose.models.PackagePlan || mongoose.model("PackagePlan", PackageSchema);
const Blog = mongoose.models.Blog || mongoose.model("Blog", BlogSchema);
const Review = mongoose.models.Review || mongoose.model("Review", ReviewSchema);
const CmsPage = mongoose.models.CmsPage || mongoose.model("CmsPage", CmsPageSchema);
const PortfolioCategory =
  mongoose.models.PortfolioCategory ||
  mongoose.model("PortfolioCategory", PortfolioCategorySchema);
const Portfolio =
  mongoose.models.Portfolio || mongoose.model("Portfolio", PortfolioSchema);

const TeamMemberSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true },
    name: String,
    role: String,
    headline: String,
    location: String,
    about: String,
    image: String,
    coverImage: String,
    skills: [String],
    experience: Array,
    education: Array,
    socials: Object,
    order: Number,
    published: Boolean,
    featuredOnHome: Boolean,
  },
  { timestamps: true }
);

const TeamMember =
  mongoose.models.TeamMember || mongoose.model("TeamMember", TeamMemberSchema);

function loadCloudinaryMap() {
  try {
    return JSON.parse(readFileSync(join(root, "scripts", "cloudinary-map.json"), "utf8"));
  } catch {
    return {};
  }
}

function remapUrls(value, map) {
  if (!map || !Object.keys(map).length) return value;
  if (typeof value === "string") {
    if (map[value]) return map[value];
    // also rewrite urls embedded in HTML content
    let out = value;
    for (const [local, remote] of Object.entries(map)) {
      out = out.split(local).join(remote);
    }
    return out;
  }
  if (Array.isArray(value)) return value.map((v) => remapUrls(v, map));
  if (value && typeof value === "object") {
    const next = {};
    for (const [k, v] of Object.entries(value)) next[k] = remapUrls(v, map);
    return next;
  }
  return value;
}

async function main() {
  const seedMod = await import("../src/lib/seed-data.js");
  const servicesMod = await import("../src/data/services.js");
  const urlMap = loadCloudinaryMap();
  if (Object.keys(urlMap).length) {
    console.log(`Cloudinary map loaded: ${Object.keys(urlMap).length} paths`);
  } else {
    console.warn("No cloudinary-map.json — seeding with local /images paths");
  }

  const {
    HOME_SECTIONS,
    PACKAGE_SEED,
    BLOG_SEED,
    REVIEW_SEED,
    CMS_PAGE_SEED,
    PORTFOLIO_CATEGORY_SEED,
    PORTFOLIO_SEED,
    TEAM_SEED,
  } = seedMod;

  await mongoose.connect(uri);
  console.log("Connected to MongoDB");

  const email = (process.env.ADMIN_EMAIL || "").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  if (!email || !password) {
    console.error("ADMIN_EMAIL and ADMIN_PASSWORD are required to seed admin");
    process.exit(1);
  }
  const passwordHash = await bcrypt.hash(password, 12);

  await AdminUser.findOneAndUpdate(
    { email },
    { email, passwordHash, name: "Devlix Admin" },
    { upsert: true, new: true }
  );
  console.log(`Admin ready: ${email}`);

  await SiteSettings.findOneAndUpdate(
    { key: "main" },
    {
      key: "main",
      logoUrl: remapUrls("/images/devlix-logo.png", urlMap),
      email: "hello@devlix.com",
      phone: "+92 300 0000000",
      address: "Lahore, Pakistan",
      hours: "Mon – Fri: 9:00 AM – 6:00 PM",
      footerText:
        "Software, websites, and growth solutions that help modern businesses ship faster and scale with confidence.",
      copyrightText: "Built with care for modern brands.",
      footerLogoUrl: remapUrls("/images/devlix-logo-white.png", urlMap),
      socials: { linkedin: "#", twitter: "#", github: "#" },
      navLinks: [
        { label: "Home", href: "/#home" },
        { label: "About", href: "/#about" },
        { label: "Services", href: "/services" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Team", href: "/team" },
        { label: "Packages", href: "/#packages" },
        { label: "Blogs", href: "/blogs" },
        { label: "Contact", href: "/#contact" },
      ],
      footerLinks: [
        { label: "About", href: "/#about" },
        { label: "Services", href: "/services" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Team", href: "/team" },
        { label: "Packages", href: "/#packages" },
        { label: "Blogs", href: "/blogs" },
        { label: "Contact", href: "/#contact" },
      ],
    },
    { upsert: true }
  );
  console.log("Site settings seeded");

  for (const [key, data] of Object.entries(HOME_SECTIONS)) {
    await HomeSection.findOneAndUpdate(
      { key },
      { key, data: remapUrls(data, urlMap) },
      { upsert: true }
    );
  }
  console.log("Home sections seeded");

  const featuredSlugs = {
    "ui-ux-design": { homeFeatured: true, homeHighlight: false },
    "frontend-development": { homeFeatured: true, homeHighlight: true },
    "seo-optimization": { homeFeatured: true, homeHighlight: false },
  };

  const services = servicesMod.SERVICES || [];
  for (let i = 0; i < services.length; i++) {
    const s = remapUrls(services[i], urlMap);
    const featured = featuredSlugs[s.slug] || {
      homeFeatured: false,
      homeHighlight: false,
    };
    await Service.findOneAndUpdate(
      { slug: s.slug },
      { ...s, order: i + 1, published: true, ...featured },
      { upsert: true }
    );
  }
  console.log(`Services seeded: ${services.length}`);

  for (const plan of PACKAGE_SEED) {
    await PackagePlan.findOneAndUpdate(
      { name: plan.name },
      {
        ...remapUrls(plan, urlMap),
        published: true,
        ctaLabel: "Get Started",
        ctaHref: "#contact",
      },
      { upsert: true }
    );
  }
  console.log("Packages seeded");

  for (let i = 0; i < BLOG_SEED.length; i++) {
    const b = remapUrls(BLOG_SEED[i], urlMap);
    await Blog.findOneAndUpdate(
      { slug: b.slug },
      {
        ...b,
        order: i + 1,
        published: true,
        content: b.content || b.excerpt || "",
      },
      { upsert: true }
    );
  }
  console.log("Blogs seeded");

  for (const review of REVIEW_SEED) {
    await Review.findOneAndUpdate(
      { name: review.name, quote: review.quote },
      { ...remapUrls(review, urlMap), published: true },
      { upsert: true }
    );
  }
  console.log("Reviews seeded");

  for (const page of CMS_PAGE_SEED) {
    await CmsPage.findOneAndUpdate(
      { slug: page.slug },
      { ...remapUrls(page, urlMap), published: true },
      { upsert: true }
    );
  }
  console.log("CMS pages seeded");

  await PortfolioCategory.deleteMany({});
  await PortfolioCategory.insertMany(
    PORTFOLIO_CATEGORY_SEED.map((name, index) => ({
      name,
      order: index + 1,
    }))
  );
  console.log(`Portfolio categories seeded: ${PORTFOLIO_CATEGORY_SEED.length}`);

  for (let i = 0; i < PORTFOLIO_SEED.length; i++) {
    const p = remapUrls(PORTFOLIO_SEED[i], urlMap);
    const sideImage = p.image || p.heroImage || "";
    const contentBlocks = [
      {
        eyebrow: "Overview",
        title: "Built to Perform. Designed to Scale.",
        body: p.overview || p.description || "",
        meta: p.meta || "",
        image: sideImage,
        imageSide: "right",
        list: [],
      },
      {
        eyebrow: "Stack",
        title: "Technologies Used",
        body: `The tools and platforms that powered ${p.title || "this project"}.`,
        meta: "",
        image: (p.gallery || [])[1] || (p.gallery || [])[0] || sideImage,
        imageSide: "right",
        list: [...(p.technologies || [])],
      },
    ].filter((b) => b.body || b.list.length);

    const gallerySection = {
      eyebrow: "Gallery",
      title: p.title ? `More from ${p.title}` : "Gallery",
      items: (p.gallery || []).filter(Boolean).map((src, index) => ({
        number: String(index + 1).padStart(2, "0"),
        title: index === 0 ? "Primary view" : `Detail shot ${index + 1}`,
        description:
          index === 0 && p.clientReview
            ? p.clientReview
            : `A closer look at the ${p.title || "project"} experience.`,
        image: src,
        imageSide: index % 2 === 1 ? "left" : "right",
      })),
    };

    const factsSection = {
      eyebrow: "Project Facts",
      title: "What made this project work",
      image: (p.gallery || [])[0] || sideImage,
      imageSide: "left",
      items: [
        p.clientName ? `Client: ${p.clientName}` : null,
        p.completedAt ? `Completed: ${p.completedAt}` : null,
        p.deadline ? `Timeline: ${p.deadline}` : null,
        p.year ? `Year: ${p.year}` : null,
        p.category ? `Category: ${p.category}` : null,
        p.liveLink ? "Live project available" : null,
      ].filter(Boolean),
    };

    await Portfolio.findOneAndUpdate(
      { slug: p.slug },
      {
        ...p,
        contentBlocks,
        gallerySection,
        factsSection,
        order: i + 1,
        published: true,
      },
      { upsert: true }
    );
  }
  console.log(`Portfolio projects seeded: ${PORTFOLIO_SEED.length}`);

  for (let i = 0; i < TEAM_SEED.length; i++) {
    const m = remapUrls(TEAM_SEED[i], urlMap);
    await TeamMember.findOneAndUpdate(
      { slug: m.slug },
      { ...m, order: i + 1, published: true },
      { upsert: true }
    );
  }
  console.log(`Team members seeded: ${TEAM_SEED.length}`);

  await mongoose.disconnect();
  console.log("Seed complete");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
