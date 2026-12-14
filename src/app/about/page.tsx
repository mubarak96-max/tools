import Link from "next/link";

import { absoluteUrl, buildMetadata, SITE_NAME } from "@/lib/seo/metadata";

const PAGE_TITLE = `About ${SITE_NAME}`;
const PAGE_DESCRIPTION =
  "FindBest Tools is a directory of AI tools, micro-SaaS ideas, micro-SaaS examples, SaaS products and startups, built for founders, makers and teams.";

export const metadata = buildMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/about",
});

const SECTIONS = [
  {
    label: "AI tools",
    body: "AI products for writing, images, video, code, research, sales and daily work. Each listing says what the tool does, who it suits and how it is priced.",
  },
  {
    label: "Micro-SaaS ideas",
    body: "Small software ideas one person or a small team can build and run. Each idea names the problem, the buyer and a simple way to charge for it.",
  },
  {
    label: "Micro-SaaS examples",
    body: "Real small software businesses: what they sell, who buys it and how they grew. Use them as proof that a niche can pay.",
  },
  {
    label: "SaaS and startups",
    body: "Larger software companies and new startups, grouped by category and use case, so you can compare options side by side.",
  },
];

const AUDIENCES = [
  {
    label: "Founders and indie makers",
    body: "Find an idea worth building, check who already sells in that space and see how others price.",
  },
  {
    label: "Teams and operators",
    body: "Pick the right AI tool or SaaS product for a job without testing ten of them first.",
  },
  {
    label: "Investors and researchers",
    body: "Track new startups and the categories where small products are winning.",
  },
];

const PRINCIPLES = [
  "Every listing states what the product does in plain words.",
  "Pricing, audience and use case sit on each listing, so you can compare fast.",
  "Ideas and examples stay separate: an idea is a starting point, an example is a business that exists.",
  "We update listings when products change price, scope or status.",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: absoluteUrl("/about"),
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl("/"),
  },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-4xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-b border-border pb-10">
        <p className="section-label">About</p>
        <h1 className="text-4xl text-foreground sm:text-5xl">{PAGE_TITLE}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-secondary">
          {SITE_NAME} is a directory of AI tools, micro-SaaS ideas, micro-SaaS examples, SaaS
          products and startups. We collect them in one place so you can find a tool to use, an
          idea to build or a business to learn from.
        </p>
      </header>

      <section className="py-12">
        <h2 className="text-2xl text-foreground">What you will find here</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {SECTIONS.map((section) => (
            <div key={section.label} className="stripe-mini-card">
              <h3 className="text-lg text-foreground">{section.label}</h3>
              <p className="mt-2 leading-7 text-secondary">{section.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border py-12">
        <h2 className="text-2xl text-foreground">Who it is for</h2>
        <dl className="mt-6 space-y-6">
          {AUDIENCES.map((audience) => (
            <div key={audience.label}>
              <dt className="font-semibold text-foreground">{audience.label}</dt>
              <dd className="mt-1 leading-7 text-secondary">{audience.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-border py-12">
        <h2 className="text-2xl text-foreground">How we list products</h2>
        <ul className="mt-6 space-y-3">
          {PRINCIPLES.map((principle) => (
            <li key={principle} className="flex gap-3 leading-7 text-secondary">
              <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {principle}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border pt-12">
        <h2 className="text-2xl text-foreground">Start exploring</h2>
        <p className="mt-3 max-w-2xl leading-7 text-secondary">
          Browse the directory to find your next tool, idea or startup to study.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          Browse the directory
        </Link>
      </section>
    </article>
  );
}
