const SITE = "https://devlixsolution.com";
const ORG = { "@id": `${SITE}/#organization` };

function abs(url) {
  if (!url) return undefined;
  return url.startsWith("http") ? url : `${SITE}${url.startsWith("/") ? "" : "/"}${url}`;
}

function breadcrumb(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function serviceSchema(service) {
  const url = `${SITE}/services/${service.slug}`;
  const graph = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.title,
      description: service.description || service.intro || undefined,
      url,
      image: abs(service.heroImage),
      provider: ORG,
      areaServed: "Worldwide",
    },
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
  ];
  const faqs = (service.faqs || []).filter((f) => f.q && f.a);
  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function blogSchema(blog) {
  const url = `${SITE}/blogs/${blog.slug}`;
  const date = blog.date && !Number.isNaN(Date.parse(blog.date)) ? new Date(blog.date).toISOString() : undefined;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: blog.title,
        description: blog.excerpt || undefined,
        image: abs(blog.image),
        url,
        datePublished: date,
        dateModified: blog.updatedAt ? new Date(blog.updatedAt).toISOString() : date,
        author: ORG,
        publisher: ORG,
        mainEntityOfPage: url,
      },
      breadcrumb([
        { name: "Home", path: "/" },
        { name: "Blogs", path: "/blogs" },
        { name: blog.title, path: `/blogs/${blog.slug}` },
      ]),
    ],
  };
}

export function personSchema(member) {
  const url = `${SITE}/team/${member.slug}`;
  const sameAs = Object.values(member.socials || {}).filter((v) => typeof v === "string" && v.startsWith("http"));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${url}#person`,
        name: member.name,
        jobTitle: member.role || undefined,
        description: member.headline || member.about || undefined,
        image: abs(member.image),
        url,
        worksFor: ORG,
        knowsAbout: member.skills?.length ? member.skills : undefined,
        sameAs: sameAs.length ? sameAs : undefined,
      },
      breadcrumb([
        { name: "Home", path: "/" },
        { name: "Team", path: "/team" },
        { name: member.name, path: `/team/${member.slug}` },
      ]),
    ],
  };
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
