import type { Metadata } from "next";

import { SITE_NAME } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  title: { absolute: SITE_NAME },
};

export default function Home() {
  return (
    <section className="flex min-h-[calc(100vh-14rem)] items-center justify-center text-center">
      <div>
        <h1 className="text-4xl font-bold text-foreground sm:text-5xl">Welcome to {SITE_NAME}</h1>
        <p className="mt-4 text-lg text-muted-foreground">Thanks for visiting.</p>
      </div>
    </section>
  );
}
