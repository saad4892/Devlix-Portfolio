/** Fact lines derived from Basics card fields (category dropdown, year, client…). */
export function buildAutoFacts(data = {}) {
  return [
    data.clientName ? `Client: ${data.clientName}` : null,
    data.completedAt ? `Completed: ${data.completedAt}` : null,
    data.deadline ? `Timeline: ${data.deadline}` : null,
    data.year ? `Year: ${data.year}` : null,
    data.category ? `Category: ${data.category}` : null,
    data.liveLink ? "Live project available" : null,
  ].filter(Boolean);
}

const AUTO_FACT_RE =
  /^(Client|Completed|Timeline|Year|Category):\s*|Live project available$/i;

/** Custom lines only — strips auto-generated Basics lines. */
export function extractExtraFacts(items = []) {
  return (items || [])
    .map((x) => String(x || "").trim())
    .filter((x) => x && !AUTO_FACT_RE.test(x));
}

/**
 * Normalize portfolio doc into detail-page sections.
 * Builds structured sections from new fields, with legacy fallbacks.
 */
export function resolvePortfolioDetail(project = {}) {
  const hero = project.heroImage || project.image || "/images/work-1.webp";
  const sideImage = project.image || hero;

  let contentBlocks = Array.isArray(project.contentBlocks)
    ? project.contentBlocks.filter(
        (b) => b && (b.title || b.body || b.image || (b.list || []).length)
      )
    : [];

  if (!contentBlocks.length) {
    if (project.overview || project.description) {
      contentBlocks.push({
        eyebrow: "Overview",
        title: "Built to Perform. Designed to Scale.",
        body: project.overview || project.description || "",
        meta: project.meta || "",
        image: sideImage,
        imageSide: "right",
        list: [],
      });
    }
    if ((project.technologies || []).length) {
      contentBlocks.push({
        eyebrow: "Stack",
        title: "Technologies Used",
        body: `The tools and platforms that powered ${project.title || "this project"}.`,
        meta: "",
        image: (project.gallery || [])[1] || (project.gallery || [])[0] || sideImage,
        imageSide: "right",
        list: project.technologies || [],
      });
    }
  }

  const gallerySection = {
    eyebrow: project.gallerySection?.eyebrow || "Gallery",
    title:
      project.gallerySection?.title ||
      (project.title ? `More from ${project.title}` : "Gallery"),
    items: Array.isArray(project.gallerySection?.items)
      ? project.gallerySection.items.filter((i) => i && (i.title || i.image))
      : [],
  };

  if (!gallerySection.items.length && (project.gallery || []).length) {
    gallerySection.items = (project.gallery || []).filter(Boolean).map((src, index) => ({
      number: String(index + 1).padStart(2, "0"),
      title: index === 0 ? "Primary view" : `Detail shot ${index + 1}`,
      description:
        index === 0 && project.clientReview
          ? project.clientReview
          : `A closer look at the ${project.title || "project"} experience — crafted for clarity, speed, and conversion.`,
      image: src,
      imageSide: index % 2 === 1 ? "left" : "right",
    }));
  }

  const autoFacts = buildAutoFacts(project);
  const extraFacts = extractExtraFacts(project.factsSection?.items || []);

  const factsSection = {
    eyebrow: project.factsSection?.eyebrow || "Project Facts",
    title: project.factsSection?.title || "What made this project work",
    image: project.factsSection?.image || (project.gallery || [])[0] || hero,
    imageSide: project.factsSection?.imageSide || "left",
    items: [...autoFacts, ...extraFacts],
  };

  // Original page order: overview-style blocks → facts → stack/list blocks → gallery
  const overviewBlocks = contentBlocks.filter((b) => !(b.list || []).length);
  const stackBlocks = contentBlocks.filter((b) => (b.list || []).length);

  return {
    hero,
    contentBlocks,
    overviewBlocks,
    stackBlocks,
    gallerySection,
    factsSection,
  };
}

/** Hydrate admin form from DB doc, building structured sections from legacy fields when missing. */
export function hydratePortfolioForm(data = {}) {
  let contentBlocks = Array.isArray(data.contentBlocks) ? [...data.contentBlocks] : [];
  if (!contentBlocks.length) {
    const sideImage = data.image || data.heroImage || "";
    if (data.overview || data.description) {
      contentBlocks.push({
        ...EMPTY_CONTENT_BLOCK,
        eyebrow: "Overview",
        title: "Built to Perform. Designed to Scale.",
        body: data.overview || data.description || "",
        meta: data.meta || "",
        image: sideImage,
        imageSide: "right",
      });
    }
    if ((data.technologies || []).length) {
      contentBlocks.push({
        ...EMPTY_CONTENT_BLOCK,
        eyebrow: "Stack",
        title: "Technologies Used",
        body: `The tools and platforms that powered ${data.title || "this project"}.`,
        image: (data.gallery || [])[1] || (data.gallery || [])[0] || sideImage,
        imageSide: "right",
        list: [...(data.technologies || [])],
      });
    }
  }

  const gallerySection = {
    ...EMPTY_GALLERY_SECTION,
    ...(data.gallerySection || {}),
    items: Array.isArray(data.gallerySection?.items)
      ? data.gallerySection.items
      : [],
  };
  if (!gallerySection.items.length && (data.gallery || []).length) {
    gallerySection.eyebrow = gallerySection.eyebrow || "Gallery";
    gallerySection.title =
      gallerySection.title ||
      (data.title ? `More from ${data.title}` : "Gallery");
    gallerySection.items = (data.gallery || []).filter(Boolean).map((src, index) => ({
      ...EMPTY_GALLERY_ITEM,
      number: String(index + 1).padStart(2, "0"),
      title: index === 0 ? "Primary view" : `Detail shot ${index + 1}`,
      description:
        index === 0 && data.clientReview
          ? data.clientReview
          : `A closer look at the ${data.title || "project"} experience.`,
      image: src,
      imageSide: index % 2 === 1 ? "left" : "right",
    }));
  }

  const factsSection = {
    ...EMPTY_FACTS_SECTION,
    ...(data.factsSection || {}),
    // Only custom extras in the form — auto lines come from Basics
    items: extractExtraFacts(data.factsSection?.items || []),
  };
  if (!factsSection.image) {
    factsSection.image =
      (data.gallery || [])[0] || data.image || data.heroImage || "";
  }

  return {
    ...data,
    image: data.image || data.heroImage || "",
    heroImage: data.image || data.heroImage || "",
    contentBlocks,
    gallerySection,
    factsSection,
  };
}

export const EMPTY_CONTENT_BLOCK = {
  eyebrow: "",
  title: "",
  body: "",
  meta: "",
  image: "",
  imageSide: "right",
  list: [],
};

export const EMPTY_GALLERY_ITEM = {
  number: "",
  title: "",
  description: "",
  image: "",
  imageSide: "right",
};

export const EMPTY_FACTS_SECTION = {
  eyebrow: "Project Facts",
  title: "What made this project work",
  image: "",
  imageSide: "left",
  items: [],
};

export const EMPTY_GALLERY_SECTION = {
  eyebrow: "Gallery",
  title: "",
  items: [],
};
