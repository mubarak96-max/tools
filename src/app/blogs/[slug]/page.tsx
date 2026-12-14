import Link from "next/link";
import { notFound } from "next/navigation";

import { BLOG_POSTS, formatBlogDate, getBlogPost, type InlineSegment } from "@/lib/blogs";
import { absoluteUrl, buildMetadata, SITE_NAME } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const metadata = buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blogs/${post.slug}`,
  });

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

function renderSegment(segment: InlineSegment, index: number) {
  if (typeof segment === "string") return segment;
  if ("href" in segment) {
    return (
      <a
        key={index}
        href={segment.href}
        className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        {segment.text}
      </a>
    );
  }
  return (
    <strong key={index} className="font-semibold text-foreground">
      {segment.strong}
    </strong>
  );
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const url = absoluteUrl(`/blogs/${post.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url,
    mainEntityOfPage: url,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
  };

  return (
    <article className="mx-auto max-w-3xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="text-sm text-secondary">
        <Link href="/blogs" className="hover:text-primary">
          Blog
        </Link>
      </nav>

      <header className="mt-4 border-b border-border pb-8">
        <h1 className="text-3xl text-foreground sm:text-4xl">{post.title}</h1>
        <time dateTime={post.publishedAt} className="mt-4 block text-sm text-secondary">
          {formatBlogDate(post.publishedAt)}
        </time>
      </header>

      <div className="mt-8 space-y-6 text-lg leading-8 text-secondary">
        {post.blocks.map((block, index) => {
          if (block.type === "heading") {
            return (
              <h2 key={index} className="pt-6 text-2xl text-foreground">
                {block.text}
              </h2>
            );
          }
          if (block.type === "quote") {
            return (
              <blockquote key={index} className="border-l-4 border-primary pl-5 text-foreground">
                {block.text}
              </blockquote>
            );
          }
          return <p key={index}>{block.content.map(renderSegment)}</p>;
        })}
      </div>
    </article>
  );
}
