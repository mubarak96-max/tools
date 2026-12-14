import type { Metadata } from "next";
import Link from "next/link";

import { BLOG_POSTS, formatBlogDate } from "@/lib/blogs";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  title: { absolute: SITE_NAME },
};

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl">
      <header className="border-b border-border pb-10">
        <h1 className="text-4xl font-bold text-foreground sm:text-5xl">Welcome to {SITE_NAME}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-secondary">{SITE_DESCRIPTION}</p>
      </header>

      <section className="pt-10">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl text-foreground">Latest from the blog</h2>
          <Link href="/blogs" className="text-sm font-medium text-primary hover:text-primary-hover">
            All posts
          </Link>
        </div>

        <ul className="mt-4 divide-y divide-border">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug} className="py-6">
              <time dateTime={post.publishedAt} className="text-sm text-secondary">
                {formatBlogDate(post.publishedAt)}
              </time>
              <h3 className="mt-2 text-xl text-foreground">
                <Link href={`/blogs/${post.slug}`} className="hover:text-primary">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2 leading-7 text-secondary">{post.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
