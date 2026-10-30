import bcrypt from "bcryptjs";
import { ApiResponse } from "@/lib/api/ApiResponse";
import { asyncHandler } from "@/lib/api/asyncHandler";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { env } from "@/lib/env";
import {
  BLOG_SEED,
  CMS_PAGE_SEED,
  HOME_SECTIONS,
  PACKAGE_SEED,
  PORTFOLIO_CATEGORY_SEED,
  PORTFOLIO_SEED,
  REVIEW_SEED,
  TEAM_SEED,
} from "@/lib/seed-data";
import { SERVICES } from "@/data/services";
import { AdminUser } from "@/models/AdminUser";
import { DEFAULT_PAGE_SECTION_SEED } from "@/lib/pageSections";
import { Blog } from "@/models/Blog";
import { CmsPage } from "@/models/CmsPage";
import { HomeSection } from "@/models/HomeSection";
import { PackagePlan } from "@/models/Package";
import { PageSection } from "@/models/PageSection";
import { Portfolio } from "@/models/Portfolio";
import { PortfolioCategory } from "@/models/PortfolioCategory";
import { Review } from "@/models/Review";
import { Service } from "@/models/Service";
import { SiteSettings } from "@/models/SiteSettings";
import { TeamMember } from "@/models/TeamMember";

export const POST = asyncHandler(async () => {
  await connectDB();
  const adminCount = await AdminUser.countDocuments();
  if (adminCount > 0) {
    await requireAdmin();
  }

  const email = env.adminEmail.toLowerCase();
  const passwordHash = await bcrypt.hash(env.adminPassword, 12);

  await AdminUser.findOneAndUpdate(
    { email },
    { email, passwordHash, name: "Devlix Admin" },
    { upsert: true }
  );

  await SiteSettings.findOneAndUpdate(
    { key: "main" },
    {
      key: "main",
      logoUrl: "/images/devlix-logo.png",
      email: "hello@devlix.com",
      phone: "+92 300 0000000",
      address: "Lahore, Pakistan",
      hours: "Mon – Fri: 9:00 AM – 6:00 PM",
      footerText:
        "Software, websites, and growth solutions that help modern businesses ship faster and scale with confidence.",
      copyrightText: "Built with care for modern brands.",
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
      headerCta: { label: "Get Consultation", href: "/#contact" },
    },
    { upsert: true }
  );

  for (const [key, data] of Object.entries(HOME_SECTIONS)) {
    await HomeSection.findOneAndUpdate({ key }, { key, data }, { upsert: true });
  }

  const featuredSlugs = {
    "ui-ux-design": { homeFeatured: true, homeHighlight: false },
    "frontend-development": { homeFeatured: true, homeHighlight: true },
    "seo-optimization": { homeFeatured: true, homeHighlight: false },
  };

  for (let i = 0; i < SERVICES.length; i++) {
    const s = SERVICES[i];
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

  for (const plan of PACKAGE_SEED) {
    await PackagePlan.findOneAndUpdate(
      { name: plan.name },
      { ...plan, published: true, ctaLabel: "Get Started", ctaHref: "#contact" },
      { upsert: true }
    );
  }

  for (let i = 0; i < BLOG_SEED.length; i++) {
    const b = BLOG_SEED[i];
    await Blog.findOneAndUpdate(
      { slug: b.slug },
      { ...b, order: i + 1, published: true, content: b.excerpt || "" },
      { upsert: true }
    );
  }

  for (const review of REVIEW_SEED) {
    await Review.findOneAndUpdate(
      { name: review.name, quote: review.quote },
      { ...review, published: true },
      { upsert: true }
    );
  }

  for (const page of CMS_PAGE_SEED) {
    await CmsPage.findOneAndUpdate(
      { slug: page.slug },
      {
        ...page,
        published: true,
        sections: page.sections || [{ type: "content", name: "Content" }],
      },
      { upsert: true }
    );
  }

  await PageSection.deleteMany({});
  await PageSection.insertMany(DEFAULT_PAGE_SECTION_SEED);

  await PortfolioCategory.deleteMany({});
  await PortfolioCategory.insertMany(
    PORTFOLIO_CATEGORY_SEED.map((name, index) => ({
      name,
      order: index + 1,
    }))
  );

  for (let i = 0; i < PORTFOLIO_SEED.length; i++) {
    const p = PORTFOLIO_SEED[i];
    await Portfolio.findOneAndUpdate(
      { slug: p.slug },
      { ...p, order: i + 1, published: true },
      { upsert: true }
    );
  }

  for (let i = 0; i < TEAM_SEED.length; i++) {
    const m = TEAM_SEED[i];
    await TeamMember.findOneAndUpdate(
      { slug: m.slug },
      { ...m, order: i + 1, published: true },
      { upsert: true }
    );
  }

  return ApiResponse.success(null, "Database seeded successfully");
});
