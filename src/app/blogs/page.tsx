import Link from "next/link";

import { BLOG_POSTS, formatBlogDate } from "@/lib/blogs";
import { absoluteUrl, buildMetadata, SITE_NAME } from "@/lib/seo/metadata";

const PAGE_TITLE = `Blog | ${SITE_NAME}`;
const PAGE_DESCRIPTION =
  "Guides for founders and makers on launching products, finding tools and growing small software businesses.";

export const metadata = buildMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/blogs",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: absoluteUrl("/blogs"),
  blogPost: BLOG_POSTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: absoluteUrl(`/blogs/${post.slug}`),
    datePublished: post.publishedAt,
  })),
};

export default function BlogsPage() {
  return (
    <section className="mx-auto max-w-4xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-b border-border pb-10">
        <p className="section-label">Blog</p>
        <h1 className="text-4xl text-foreground sm:text-5xl">Blog</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-secondary">{PAGE_DESCRIPTION}</p>
      </header>

      <ul className="divide-y divide-border">
        {BLOG_POSTS.map((post) => (
          <li key={post.slug} className="py-8">
            <time dateTime={post.publishedAt} className="text-sm text-secondary">
              {formatBlogDate(post.publishedAt)}
            </time>
            <h2 className="mt-2 text-2xl text-foreground">
              <Link href={`/blogs/${post.slug}`} className="hover:text-primary">
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 leading-7 text-secondary">{post.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
