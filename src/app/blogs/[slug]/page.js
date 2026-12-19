import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import BlogDetail from "@/components/BlogDetail";
import { getBlogBySlug, getPublishedBlogs } from "@/lib/content";
import { JsonLd, blogSchema } from "@/lib/schema";

export async function generateStaticParams() {
  try {
    const blogs = await getPublishedBlogs();
    return blogs.map((b) => ({ slug: b.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return { title: "Blog | Devlix" };
  return pageMetadata({
    title: `${blog.title} | Devlix Blog`,
    description: blog.excerpt || blog.title,
    path: `/blogs/${slug}`,
  });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const [blog, all] = await Promise.all([
    getBlogBySlug(slug),
    getPublishedBlogs(),
  ]);
  if (!blog) notFound();

  const related = all.filter((b) => b.slug !== blog.slug).slice(0, 3);

  return (<><JsonLd data={blogSchema(blog)} /><BlogDetail blog={blog} related={related} /></>);
}
