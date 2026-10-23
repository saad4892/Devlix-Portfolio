import { connectDB } from "@/lib/db";
import {
  HOME_SECTIONS,
  PACKAGES_INTRO,
  PORTFOLIO_CATEGORY_SEED,
  PORTFOLIO_SEED,
  TEAM_SEED,
} from "@/lib/seed-data";
import { Blog } from "@/models/Blog";
import { CmsPage } from "@/models/CmsPage";
import { HomeSection } from "@/models/HomeSection";
import { PackagePlan } from "@/models/Package";
import { Portfolio } from "@/models/Portfolio";
import { PortfolioCategory } from "@/models/PortfolioCategory";
import { Review } from "@/models/Review";
import { Service } from "@/models/Service";
import { SiteSettings } from "@/models/SiteSettings";
import { Lead } from "@/models/Lead";
import { Subscriber } from "@/models/Subscriber";
import { TeamMember } from "@/models/TeamMember";

function lean(doc) {
  if (!doc) return null;
  return typeof doc.toObject === "function" ? doc.toObject() : doc;
}

export async function getHomeSection(key) {
  try {
    await connectDB();
    const section = await HomeSection.findOne({ key }).lean();
    return section?.data || HOME_SECTIONS[key] || {};
  } catch {
    return HOME_SECTIONS[key] || {};
  }
}

export async function getAllHomeSections() {
  try {
    await connectDB();
    const sections = await HomeSection.find().lean();
    const map = { ...HOME_SECTIONS };
    for (const section of sections) {
      map[section.key] = section.data;
    }
    return map;
  } catch {
    return { ...HOME_SECTIONS };
  }
}

export async function getSiteSettings() {
  try {
    await connectDB();
    const settings = await SiteSettings.findOne({ key: "main" }).lean();
    if (settings) return settings;
  } catch {
    /* fallback */
  }

  return {
    logoUrl: "/images/devlix-logo.png",
    email: "hello@devlix.com",
    phone: "+92 300 0000000",
    address: "Lahore, Pakistan",
    hours: "Mon – Fri: 9:00 AM – 6:00 PM",
    footerText:
      "Software, websites, and growth solutions that help modern businesses ship faster and scale with confidence.",
    copyrightText: "Built with care for modern brands.",
    footerLogoUrl: "/images/devlix-logo-white.png",
    socials: { linkedin: "#", twitter: "#", github: "#" },
    socialLinks: [
      { label: "LinkedIn", href: "#", icon: "FaLinkedinIn" },
      { label: "X", href: "#", icon: "FaXTwitter" },
      { label: "GitHub", href: "#", icon: "FaGithub" },
    ],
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
  };
}

export async function getPublishedServices() {
  try {
    await connectDB();
    const services = await Service.find({ published: true })
      .sort({ order: 1 })
      .lean();
    if (services.length) return services;
  } catch {
    /* fallback below */
  }

  const { SERVICES } = await import("@/data/services");
  return SERVICES;
}

export async function getHomeFeaturedServices() {
  try {
    await connectDB();
    const services = await Service.find({
      published: true,
      homeFeatured: true,
    })
      .sort({ order: 1 })
      .lean();
    if (services.length) return services;
  } catch {
    /* fallback */
  }

  return [];
}

export async function getServiceBySlug(slug) {
  try {
    await connectDB();
    const service = await Service.findOne({ slug, published: true }).lean();
    if (service) return service;
  } catch {
    /* fallback */
  }

  const { getServiceBySlug: localGet } = await import("@/data/services");
  return localGet(slug);
}

export async function getPublishedPackages() {
  try {
    await connectDB();
    const plans = await PackagePlan.find({ published: true })
      .sort({ order: 1 })
      .lean();
    if (plans.length) {
      return { intro: PACKAGES_INTRO, plans };
    }
  } catch {
    /* fallback */
  }

  const { PACKAGE_SEED } = await import("@/lib/seed-data");
  return { intro: PACKAGES_INTRO, plans: PACKAGE_SEED };
}

export async function getPublishedBlogs() {
  try {
    await connectDB();
    const blogs = await Blog.find({ published: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    if (blogs.length) return blogs;
  } catch {
    /* fallback */
  }

  const { BLOG_SEED } = await import("@/lib/seed-data");
  return BLOG_SEED;
}

export async function getBlogBySlug(slug) {
  try {
    await connectDB();
    const blog = await Blog.findOne({ slug, published: true }).lean();
    if (blog) return blog;
  } catch {
    /* fallback */
  }

  const { BLOG_SEED } = await import("@/lib/seed-data");
  return BLOG_SEED.find((b) => b.slug === slug) || null;
}

export async function getPublishedReviews() {
  try {
    await connectDB();
    const reviews = await Review.find({ published: true })
      .sort({ order: 1 })
      .lean();
    if (reviews.length) return reviews;
  } catch {
    /* fallback */
  }

  const { REVIEW_SEED } = await import("@/lib/seed-data");
  return REVIEW_SEED;
}

export async function getCmsPageBySlug(slug) {
  try {
    await connectDB();
    return await CmsPage.findOne({ slug, published: true }).lean();
  } catch {
    return null;
  }
}

export async function getPublishedCmsPages() {
  try {
    await connectDB();
    return await CmsPage.find({ published: true }).sort({ createdAt: -1 }).lean();
  } catch {
    return [];
  }
}

export async function getPortfolioCategories() {
  try {
    await connectDB();
    const cats = await PortfolioCategory.find().sort({ order: 1 }).lean();
    if (cats.length) return cats.map((c) => c.name);
  } catch {
    /* fallback */
  }
  return [...PORTFOLIO_CATEGORY_SEED];
}

export async function getPublishedPortfolios() {
  try {
    await connectDB();
    const items = await Portfolio.find({ published: true })
      .sort({ order: 1 })
      .lean();
    if (items.length) return items;
  } catch {
    /* fallback */
  }
  return PORTFOLIO_SEED.map((p, i) => ({ ...p, order: i + 1 }));
}

export async function getHomePortfolios() {
  try {
    await connectDB();
    const items = await Portfolio.find({
      published: true,
      featuredOnHome: true,
    })
      .sort({ order: 1 })
      .lean();
    if (items.length) return items;
  } catch {
    /* fallback */
  }
  return PORTFOLIO_SEED.filter((p) => p.featuredOnHome !== false).map(
    (p, i) => ({ ...p, order: i + 1 })
  );
}

export async function getPortfolioBySlug(slug) {
  try {
    await connectDB();
    const item = await Portfolio.findOne({ slug, published: true }).lean();
    if (item) return item;
  } catch {
    /* fallback */
  }
  return PORTFOLIO_SEED.find((p) => p.slug === slug) || null;
}

export async function getPublishedTeam() {
  try {
    await connectDB();
    const items = await TeamMember.find({ published: true })
      .sort({ order: 1 })
      .lean();
    if (items.length) return items;
  } catch {
    /* fallback */
  }
  return TEAM_SEED.map((m, i) => ({ ...m, order: i + 1 }));
}

export async function getHomeTeam() {
  try {
    await connectDB();
    const items = await TeamMember.find({
      published: true,
      featuredOnHome: true,
    })
      .sort({ order: 1 })
      .lean();
    if (items.length) return items;
  } catch {
    /* fallback */
  }
  return TEAM_SEED.filter((m) => m.featuredOnHome !== false).map((m, i) => ({
    ...m,
    order: i + 1,
  }));
}

export async function getTeamMemberBySlug(slug) {
  try {
    await connectDB();
    const item = await TeamMember.findOne({ slug, published: true }).lean();
    if (item) return item;
  } catch {
    /* fallback */
  }
  return TEAM_SEED.find((m) => m.slug === slug) || null;
}

export async function getDashboardStats() {
  await connectDB();
  const [
    services,
    blogs,
    reviews,
    packages,
    pages,
    portfolios,
    team,
    leads,
    subscribers,
  ] = await Promise.all([
    Service.countDocuments(),
    Blog.countDocuments(),
    Review.countDocuments(),
    PackagePlan.countDocuments(),
    CmsPage.countDocuments(),
    Portfolio.countDocuments(),
    TeamMember.countDocuments(),
    Lead.countDocuments(),
    Subscriber.countDocuments(),
  ]);

  return {
    services,
    blogs,
    reviews,
    packages,
    pages,
    portfolios,
    team,
    leads,
    subscribers,
  };
}

export { lean };
