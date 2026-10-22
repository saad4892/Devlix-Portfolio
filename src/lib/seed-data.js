export const HOME_SECTIONS = {
  hero: {
    eyebrow: "Software, Websites & SEO That Scale",
    headline: "Digital Products & Growth Solutions for Modern Businesses",
    description:
      "Devlix builds custom software, high-performing websites, and SEO strategies that help brands get discovered, convert visitors, and grow with confidence.",
    primaryCta: { label: "Explore Services", href: "/services" },
    secondaryCta: { label: "Book a Consultation", href: "#contact" },
    rating: "4.8/5",
    trustedText: "Trusted by 1,000+ Businesses",
    checklist: [
      "Website & UI Audit",
      "SEO Growth Plan",
      "Custom Software Roadmap",
    ],
    cardTitle: "Free Consultation",
    cardCta: "Schedule Now",
    cardCtaHref: "#contact",
    image: "/images/hero-img.webp",
    avatars: [
      { src: "/images/men-1.webp", alt: "Client 1" },
      { src: "/images/men-2.webp", alt: "Client 2" },
      { src: "/images/men-3.webp", alt: "Client 3" },
      { src: "/images/men-1.webp", alt: "Client 4" },
    ],
  },
  benefits: {
    eyebrow: "What We Offer",
    title: "Services that grow your business",
  },
  stats: {
    items: [
      { value: 50, suffix: "+", label: "Companies Served" },
      { value: 120, suffix: "+", label: "Projects Delivered" },
      { value: 80, suffix: "+", label: "Happy Clients" },
      { value: 8, suffix: "+", label: "Years Experience" },
    ],
  },
  about: {
    eyebrow: "About Us",
    title: "Software That Ships.",
    titleAccent: "Results That Scale.",
    description:
      "Devlix is a software house of engineers, designers, and growth specialists. We build websites, custom software, and SEO systems that help businesses launch faster and grow with confidence.",
    features: [
      "Custom Software & Web Apps",
      "Clean, Scalable Code",
      "On-Time Project Delivery",
      "Dedicated Tech Support",
    ],
    ctaLabel: "Learn More About Us",
    ctaHref: "#contact",
    video: "/hero-video-lg.mp4",
    overlayImage: "/images/team-members.webp",
  },
  howItWorks: {
    eyebrow: "How It Works",
    title: "A Clear Look At How We Guide You To Success",
    steps: [
      {
        num: "01",
        title: "Discover",
        description: "Understand your business goals",
      },
      {
        num: "02",
        title: "Analyze",
        description: "Evaluate tech needs & opportunities",
      },
      {
        num: "03",
        title: "Plan",
        description: "Design tailored digital strategies",
      },
      {
        num: "04",
        title: "Execute",
        description: "Build, launch & support growth",
      },
    ],
  },
  servicesIntro: {
    eyebrow: "Our Services",
    title: "Everything You Need Under One Roof",
    buttonLabel: "See More",
    buttonHref: "/services",
  },
  portfolio: {
    eyebrow: "Our Portfolio",
    title: "Work We're Proud Of",
  },
  stacks: {
    eyebrow: "Trusted Platforms",
    title: "Technologies & Tools We Work With",
    items: [
      { name: "WordPress", iconKey: "wordpress" },
      { name: ".NET", iconKey: "dotnet" },
      { name: "Node.js", iconKey: "nodejs" },
      { name: "React", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "MongoDB", iconKey: "mongodb" },
    ],
  },
  team: {
    eyebrow: "Our Team",
    title: "Meet the People Behind The Magic",
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How long does it take to build a website?",
        a: "It usually takes between 2 to 6 weeks depending on the size and complexity of the project.",
      },
      {
        q: "Do you offer ongoing support?",
        a: "Yes. We provide maintenance, updates, and priority support packages after launch so your product stays fast and secure.",
      },
      {
        q: "Can you redesign my existing website?",
        a: "Absolutely. We audit your current site, keep what works, and rebuild the experience with modern UI, performance, and SEO in mind.",
      },
      {
        q: "Will my website be mobile-friendly?",
        a: "Every project we ship is fully responsive — tested across phones, tablets, and desktops for a smooth experience.",
      },
    ],
    ctaPoints: ["Web Design", "Development", "Digital Marketing"],
  },
  newsletter: {
    eyebrow: "Newsletter",
    title: "Get insights into project pricing",
    description:
      "Tell us what you need built — we'll share a clear estimate range and next steps.",
    placeholder: "Enter your email",
    buttonLabel: "Subscribe",
  },
  trust: {
    eyebrow: "Why Trust Us",
    title: "Built on Results You Can Rely On",
    items: [
      {
        title: "On-Time Delivery",
        text: "Clear timelines and milestones so your launch stays on schedule.",
        icon: "clock",
      },
      {
        title: "Secure & Reliable",
        text: "Clean architecture, best practices, and production-ready quality.",
        icon: "shield",
      },
      {
        title: "Fast Performance",
        text: "Optimized builds that load quickly and convert better.",
        icon: "zap",
      },
      {
        title: "Dedicated Support",
        text: "Real humans when you need help — before and after launch.",
        icon: "headphones",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's Build Something Great",
    subtitle: "Tell us about your project and we'll get back within 24 hours.",
    address: "Lahore, Pakistan",
    email: "hello@devlix.com",
    phone: "+92 300 0000000",
  },
};

export const PACKAGE_SEED = [
  {
    name: "Starter",
    description: "Perfect for small projects",
    monthly: 99,
    weekly: 29,
    features: ["1 Website", "Responsive Design", "Basic SEO", "Contact Form"],
    featured: false,
    order: 1,
  },
  {
    name: "Professional",
    description: "Ideal for growing businesses",
    monthly: 199,
    weekly: 59,
    features: [
      "5 Pages Website",
      "Advanced SEO",
      "Speed Optimization",
      "Priority Support",
    ],
    featured: true,
    order: 2,
  },
  {
    name: "Business",
    description: "Advanced solution for teams",
    monthly: 399,
    weekly: 119,
    features: [
      "Unlimited Pages",
      "E-commerce Ready",
      "Analytics Integration",
      "Dedicated Support",
    ],
    featured: false,
    order: 3,
  },
];

export const BLOG_SEED = [
  {
    title: "How to Build a Fast WordPress Website in 2024",
    slug: "fast-wordpress-website-2024",
    date: "March 12, 2024",
    image: "/images/work-1.webp",
    excerpt: "Tips for building fast WordPress sites.",
    content: `<p>Speed is no longer a nice-to-have for WordPress — it shapes SEO, conversions, and how professional your brand feels.</p>
<p>Start with a lean theme, limit plugins to what you actually use, and serve images in modern formats with sensible sizes. Caching and a CDN then lock in the gains.</p>
<h2>Practical checklist</h2>
<ul><li>Audit plugins and remove unused ones</li><li>Optimize hero and content images</li><li>Enable page caching + CDN</li><li>Measure Core Web Vitals after every major change</li></ul>
<p>Done consistently, these steps keep WordPress sites feeling fast as content grows.</p>`,
  },
  {
    title: "UI/UX Trends Every Startup Should Know",
    slug: "ui-ux-trends-startups",
    date: "April 3, 2024",
    image: "/images/work-2.webp",
    excerpt: "Design trends that help startups convert.",
    content: `<p>Startups win when design reduces friction — not when it chases every visual trend.</p>
<p>Focus on clear hierarchy, mobile-first flows, and CTAs that match the next best action for your buyer. Motion should guide attention, not distract from it.</p>
<figure>
<img src="/images/work-3.webp" alt="Product interface on laptop and phone" />
<figcaption>Clarity beats novelty: interfaces that feel obvious convert better.</figcaption>
</figure>
<blockquote>
<p>“Good UX is invisible. Users should finish the job without thinking about the interface.”</p>
</blockquote>
<h2>What to prioritize</h2>
<ul>
<li>Readable type and generous spacing</li>
<li>One primary action per screen</li>
<li>Trust signals near conversion points</li>
<li>Consistent components across marketing and product</li>
</ul>
<h2>A practical rollout order</h2>
<ol>
<li>Map the core journey from first visit to first value</li>
<li>Strip secondary CTAs that compete with conversion</li>
<li>Test mobile flows before expanding desktop polish</li>
<li>Instrument drop-offs and iterate weekly</li>
</ol>
<h3>Trend vs. impact</h3>
<table>
<thead>
<tr><th>Trend</th><th>When it helps</th><th>When to skip</th></tr>
</thead>
<tbody>
<tr><td>Micro-interactions</td><td>Confirming actions, guiding focus</td><td>Decorative motion on every hover</td></tr>
<tr><td>Dark mode</td><td>Long sessions, brand fit</td><td>Before core flows are clear</td></tr>
<tr><td>AI personalization</td><td>Repeat visitors with real data</td><td>Cold traffic with thin content</td></tr>
<tr><td>Glass / neumorphism</td><td>Rare brand moments</td><td>Forms, tables, dense dashboards</td></tr>
</tbody>
</table>
<p>Ship the boring fundamentals first. Trends only pay off when they serve a measurable step in the funnel.</p>
<hr />
<p><strong>Bottom line:</strong> treat design as a conversion system — hierarchy, speed, and trust — then layer tasteful trends on top.</p>`,
  },
  {
    title: "Scaling Next.js Apps Without Slowing Down",
    slug: "scaling-nextjs-apps",
    date: "May 18, 2024",
    image: "/images/work-3.webp",
    excerpt: "Performance patterns for Next.js apps.",
    content: `<p>Next.js scales well when you treat caching, data fetching, and bundle size as product decisions — not afterthoughts.</p>
<p>Prefer streaming where it helps perceived speed, keep client components intentional, and push heavy work to the server or background jobs.</p>
<h2>Patterns that hold up</h2>
<ul><li>Segment static vs dynamic routes clearly</li><li>Cache shared reads with tags you can revalidate</li><li>Lazy-load editors and charts</li><li>Watch the real user timing, not only Lighthouse</li></ul>`,
  },
  {
    title: "SEO Basics That Actually Grow Traffic",
    slug: "seo-basics-grow-traffic",
    date: "June 7, 2024",
    image: "/images/work-4.webp",
    excerpt: "Practical SEO foundations that work.",
    content: `<p>Useful SEO is mostly clarity: searchable titles, crawlable structure, and pages that answer intent better than competitors.</p>
<p>Technical hygiene matters — but content that matches what people ask for is what compounds.</p>
<h2>Foundations</h2>
<ul><li>One clear topic per page</li><li>Internal links between related content</li><li>Fast, mobile-friendly templates</li><li>Track rankings and conversions together</li></ul>`,
  },
  {
    title: "Custom Software vs Off-the-Shelf Tools",
    slug: "custom-software-vs-off-shelf",
    date: "July 22, 2024",
    image: "/images/work-5.webp",
    excerpt: "When to build custom vs buy.",
    content: `<p>Buy when the workflow is standard. Build when the workflow is your advantage.</p>
<p>Custom software costs more up front, but it removes glue work, duplicate data entry, and product limitations that off-the-shelf tools force on growing teams.</p>
<h2>A simple decision frame</h2>
<ul><li>Is this process unique to how you win?</li><li>Will SaaS limits block the next stage of growth?</li><li>Do you need ownership of data and UX?</li></ul>`,
  },
  {
    title: "Why Brand Consistency Wins Client Trust",
    slug: "brand-consistency-client-trust",
    date: "August 9, 2024",
    image: "/images/team-members.webp",
    excerpt: "Brand systems that build trust.",
    content: `<p>Clients trust brands that feel coherent across website, sales decks, product UI, and support touchpoints.</p>
<p>A simple design system — color, type, components, tone — keeps every new page aligned without reinventing the look each sprint.</p>
<h2>Make consistency easy</h2>
<ul><li>Document tokens and usage rules</li><li>Reuse components instead of one-off layouts</li><li>Align marketing and product language</li></ul>`,
  },
];

export const REVIEW_SEED = [
  {
    quote:
      "Devlix rebuilt our website and backend with clean architecture. Load times dropped and our team finally has a platform we can scale.",
    name: "Ayesha Khan",
    role: "Product Manager",
    image: "/images/men-1.webp",
    order: 1,
  },
  {
    quote:
      "From discovery to launch, the process was clear. Their frontend and SEO work helped us convert more visitors without redesigning every month.",
    name: "Hassan Ali",
    role: "Founder, Retail Brand",
    image: "/images/men-2.webp",
    order: 2,
  },
  {
    quote:
      "Professional, reliable, and fast. The WordPress and custom software delivery matched our timeline and still looks sharp months later.",
    name: "Sara Malik",
    role: "Marketing Lead",
    image: "/images/men-3.webp",
    order: 3,
  },
  {
    quote:
      "They treated our product like partners, not vendors. Communication was excellent and the UI/UX quality exceeded expectations.",
    name: "Omar Raza",
    role: "CTO, SaaS Startup",
    image: "/images/men-2.webp",
    order: 4,
  },
  {
    quote:
      "Our e-commerce store went live smoothly. Checkout flow is faster, and support after launch has been consistently helpful.",
    name: "Nadia Sheikh",
    role: "Operations Head",
    image: "/images/men-1.webp",
    order: 5,
  },
];

export const CMS_PAGE_SEED = [
  {
    title: "Privacy Policy",
    slug: "privacy-policy",
    excerpt: "How Devlix collects, uses, and protects your information.",
    image: "/images/work-4.webp",
    content: `<p>This Privacy Policy describes how Devlix collects, uses, and protects your information when you use our website and services.</p>
<h2>Information we collect</h2>
<ul>
<li>Contact details you submit through forms</li>
<li>Usage data such as pages visited and device type</li>
<li>Cookies needed for site performance and analytics</li>
</ul>
<h2>How we use it</h2>
<p>We use your information to respond to inquiries, improve our services, and communicate about projects you request.</p>
<blockquote><p>We never sell your personal data to third parties.</p></blockquote>`,
  },
  {
    title: "Terms of Service",
    slug: "terms-of-service",
    excerpt: "The rules for using Devlix website and services.",
    image: "/images/work-5.webp",
    content: `<p>By accessing the Devlix website and services, you agree to these Terms of Service.</p>
<h2>Using our site</h2>
<ol>
<li>Provide accurate information when contacting us</li>
<li>Do not misuse or attempt to disrupt the website</li>
<li>Respect intellectual property on all content</li>
</ol>
<h2>Projects &amp; deliverables</h2>
<table>
<thead><tr><th>Item</th><th>Summary</th></tr></thead>
<tbody>
<tr><td>Scope</td><td>Defined in the proposal or statement of work</td></tr>
<tr><td>Timeline</td><td>Agreed mutually before kickoff</td></tr>
<tr><td>Revisions</td><td>As specified in the project agreement</td></tr>
</tbody>
</table>
<p>Questions about these terms? Reach out via the contact form on our site.</p>`,
  },
];

export const PACKAGES_INTRO = {
  eyebrow: "Pricing Plans",
  title: "Flexible Plans for Every Business",
};

export const PORTFOLIO_CATEGORY_SEED = [
  "Web Design",
  "Development",
  "WordPress",
  "SEO",
];

export const PORTFOLIO_SEED = [
  {
    title: "Atrium Capital",
    slug: "atrium-capital",
    category: "Web Design",
    meta: "Brand identity · Web",
    year: "2025",
    image: "/images/work-1.webp",
    heroImage: "/images/work-1.webp",
    description:
      "A refined brand and marketing site for a modern investment firm — clarity, trust, and conversion-focused layout.",
    overview:
      "We redesigned Atrium Capital’s digital presence from the ground up: visual identity, responsive web experience, and a content structure that supports investor storytelling. The result is a fast, polished site that feels premium without slowing down.",
    clientName: "Atrium Capital",
    clientReview:
      "Devlix delivered a brand site that finally matches how we present ourselves to investors. Clean, fast, and easy for our team to update.",
    deadline: "6 weeks",
    completedAt: "March 2025",
    liveLink: "https://example.com",
    technologies: ["Next.js", "Tailwind CSS", "Figma"],
    gallery: ["/images/work-1.webp", "/images/portfolio-bg-1.webp"],
    contentBlocks: [
      {
        eyebrow: "Overview",
        title: "Built to Perform. Designed to Scale.",
        body:
          "We redesigned Atrium Capital’s digital presence from the ground up: visual identity, responsive web experience, and a content structure that supports investor storytelling. The result is a fast, polished site that feels premium without slowing down.",
        meta: "Brand identity · Web",
        image: "/images/work-1.webp",
        imageSide: "right",
        list: [],
      },
      {
        eyebrow: "Stack",
        title: "Technologies Used",
        body: "The tools and platforms that powered Atrium Capital.",
        meta: "",
        image: "/images/portfolio-bg-1.webp",
        imageSide: "right",
        list: ["Next.js", "Tailwind CSS", "Figma"],
      },
    ],
    gallerySection: {
      eyebrow: "Gallery",
      title: "More from Atrium Capital",
      items: [
        {
          number: "01",
          title: "Primary view",
          description:
            "Devlix delivered a brand site that finally matches how we present ourselves to investors. Clean, fast, and easy for our team to update.",
          image: "/images/work-1.webp",
          imageSide: "right",
        },
        {
          number: "02",
          title: "Detail shot 2",
          description:
            "A closer look at the Atrium Capital experience — crafted for clarity, speed, and conversion.",
          image: "/images/portfolio-bg-1.webp",
          imageSide: "left",
        },
      ],
    },
    factsSection: {
      eyebrow: "Project Facts",
      title: "What made this project work",
      image: "/images/work-1.webp",
      imageSide: "left",
      items: [
        "Client: Atrium Capital",
        "Completed: March 2025",
        "Timeline: 6 weeks",
        "Year: 2025",
        "Category: Web Design",
        "Live project available",
      ],
    },
    featuredOnHome: true,
  },
  {
    title: "Nova Commerce",
    slug: "nova-commerce",
    category: "Development",
    meta: "E-Commerce · Development",
    year: "2025",
    image: "/images/work-2.webp",
    heroImage: "/images/work-2.webp",
    description:
      "Custom e-commerce storefront with streamlined checkout and inventory-ready product pages.",
    overview:
      "Nova needed a storefront that could grow with their catalog. We built a performant shop experience with clear product hierarchy, mobile-first UX, and integrations ready for payments and shipping.",
    clientName: "Nova Retail",
    clientReview:
      "Checkout feels smoother and our conversion rate improved within the first month. The team was responsive throughout.",
    deadline: "8 weeks",
    completedAt: "January 2025",
    liveLink: "https://example.com",
    technologies: ["React", "Node.js", "MongoDB"],
    gallery: ["/images/work-2.webp", "/images/portfolio-bg-2.webp"],
    featuredOnHome: true,
  },
  {
    title: "Pulse Analytics",
    slug: "pulse-analytics",
    category: "Development",
    meta: "Dashboard · Web App",
    year: "2024",
    image: "/images/work-3.webp",
    heroImage: "/images/work-3.webp",
    description:
      "A data dashboard web app that turns complex metrics into clear, actionable views for product teams.",
    overview:
      "Pulse Analytics needed a UI that made dense data readable. We designed and built interactive charts, role-based views, and a calm visual system that keeps operators focused.",
    clientName: "Pulse Labs",
    clientReview:
      "Our ops team actually uses the dashboard daily now. The UX cut training time dramatically.",
    deadline: "10 weeks",
    completedAt: "November 2024",
    liveLink: "",
    technologies: ["Next.js", "TypeScript", "Chart.js"],
    gallery: ["/images/work-3.webp"],
    featuredOnHome: true,
  },
  {
    title: "Harbor WordPress",
    slug: "harbor-wordpress",
    category: "WordPress",
    meta: "WordPress · CMS",
    year: "2024",
    image: "/images/work-4.webp",
    heroImage: "/images/work-4.webp",
    description:
      "Custom WordPress theme and CMS setup for a content-heavy brand site.",
    overview:
      "Harbor wanted editors to publish without developer help. We shipped a flexible WordPress theme, reusable blocks, and performance hardening so content stays fast as the library grows.",
    clientName: "Harbor Media",
    clientReview:
      "Editors love it. We publish weekly without breaking the design system — exactly what we needed.",
    deadline: "5 weeks",
    completedAt: "August 2024",
    liveLink: "https://example.com",
    technologies: ["WordPress", "PHP", "ACF"],
    gallery: ["/images/work-4.webp"],
    featuredOnHome: true,
  },
  {
    title: "Lift SEO Studio",
    slug: "lift-seo-studio",
    category: "SEO",
    meta: "SEO · Growth",
    year: "2025",
    image: "/images/work-5.webp",
    heroImage: "/images/work-5.webp",
    description:
      "Technical SEO and content structure overhaul that improved organic visibility and page speed.",
    overview:
      "Lift Studio had strong creative work but weak search foundations. We audited crawlability, restructured landing pages, and shipped on-page improvements that compounded into measurable organic growth.",
    clientName: "Lift Studio",
    clientReview:
      "Organic leads started climbing within a quarter. Clear reporting and practical recommendations — no fluff.",
    deadline: "12 weeks",
    completedAt: "February 2025",
    liveLink: "https://example.com",
    technologies: ["SEO", "Next.js", "Analytics"],
    gallery: ["/images/work-5.webp"],
    featuredOnHome: true,
  },
  {
    title: "Orbit Brand Site",
    slug: "orbit-brand-site",
    category: "Web Design",
    meta: "Web Design · UI/UX",
    year: "2024",
    image: "/images/work-1.webp",
    heroImage: "/images/portfolio-bg-1.webp",
    description:
      "UI/UX and marketing website for a SaaS brand launching into a competitive space.",
    overview:
      "Orbit needed a site that explained a complex product simply. We crafted a visual language, interaction patterns, and page flows that guide visitors from curiosity to demo request.",
    clientName: "Orbit Soft",
    clientReview:
      "The design elevated our pitch. Demo requests increased and the brand finally feels premium.",
    deadline: "7 weeks",
    completedAt: "June 2024",
    liveLink: "https://example.com",
    technologies: ["Figma", "Next.js", "Framer Motion"],
    gallery: ["/images/work-1.webp", "/images/portfolio-bg-1.webp"],
    featuredOnHome: true,
  },
];

export const TEAM_SEED = [
  {
    name: "Haseeb Ahmad",
    slug: "haseeb-ahmad",
    role: "Frontend Engineer",
    headline: "Frontend Engineer at Devlix · React & Next.js",
    location: "Lahore, Pakistan",
    about:
      "I craft clean, performant interfaces with React and Next.js. Focused on design systems, accessibility, and shipping polished product experiences.",
    image: "/images/team-2.jpeg",
    coverImage: "/images/portfolio-bg-1.webp",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "UI Engineering"],
    experience: [
      {
        title: "Frontend Engineer",
        company: "Devlix",
        location: "Lahore",
        startDate: "2023",
        endDate: "Present",
        description:
          "Building marketing sites and product UIs with Next.js, design systems, and performance-first delivery.",
      },
    ],
    education: [
      {
        school: "University of Engineering & Technology",
        degree: "BS Computer Science",
        field: "Software Engineering",
        startDate: "2018",
        endDate: "2022",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
      github: "https://github.com",
      website: "",
    },
    featuredOnHome: true,
  },
  {
    name: "James Carter",
    slug: "james-carter",
    role: "UI Designer",
    headline: "Product & Brand Designer · Systems thinker",
    location: "Remote",
    about:
      "I design brand systems and product interfaces that feel intentional — from first sketch to production-ready components.",
    image: "/images/men-1.webp",
    coverImage: "/images/portfolio-bg-2.webp",
    skills: ["Figma", "UI/UX", "Design Systems", "Prototyping", "Brand"],
    experience: [
      {
        title: "UI Designer",
        company: "Devlix",
        location: "Remote",
        startDate: "2022",
        endDate: "Present",
        description:
          "Leading visual design for client brands, design systems, and high-converting landing experiences.",
      },
    ],
    education: [
      {
        school: "Rhode Island School of Design",
        degree: "BFA",
        field: "Graphic Design",
        startDate: "2016",
        endDate: "2020",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
      github: "",
      website: "https://example.com",
    },
    featuredOnHome: true,
  },
  {
    name: "Sophie Bennett",
    slug: "sophie-bennett",
    role: "Backend Engineer",
    headline: "Backend Engineer · APIs, data & reliability",
    location: "Karachi, Pakistan",
    about:
      "I build solid APIs and data layers — Node.js, MongoDB, and clean architecture that stays maintainable as products scale.",
    image: "/images/men-2.webp",
    coverImage: "/images/services-bg1.webp",
    skills: ["Node.js", "MongoDB", "REST APIs", "Auth", "System Design"],
    experience: [
      {
        title: "Backend Engineer",
        company: "Devlix",
        location: "Karachi",
        startDate: "2021",
        endDate: "Present",
        description:
          "Owning API design, database modeling, and integrations for client platforms and internal tools.",
      },
    ],
    education: [
      {
        school: "FAST-NUCES",
        degree: "BS Computer Science",
        field: "Computer Science",
        startDate: "2017",
        endDate: "2021",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "",
      github: "https://github.com",
      website: "",
    },
    featuredOnHome: true,
  },
  {
    name: "Daniel Brooks",
    slug: "daniel-brooks",
    role: "Full Stack Engineer",
    headline: "Full Stack Engineer · End-to-end product delivery",
    location: "Islamabad, Pakistan",
    about:
      "From schema to UI, I ship full-stack features that close the gap between design intent and production reality.",
    image: "/images/men-3.webp",
    coverImage: "/images/services-bg2.webp",
    skills: ["React", "Node.js", "Next.js", "MongoDB", "DevOps"],
    experience: [
      {
        title: "Full Stack Engineer",
        company: "Devlix",
        location: "Islamabad",
        startDate: "2020",
        endDate: "Present",
        description:
          "Delivering client products end-to-end — architecture, frontend, APIs, and launch support.",
      },
    ],
    education: [
      {
        school: "NUST",
        degree: "BS Software Engineering",
        field: "Software Engineering",
        startDate: "2015",
        endDate: "2019",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
      github: "https://github.com",
      website: "",
    },
    featuredOnHome: true,
  },
];
