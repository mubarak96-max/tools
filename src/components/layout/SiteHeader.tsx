import Link from "next/link";

import { SITE_NAME } from "@/lib/seo/metadata";

export default function SiteHeader() {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE_NAME} home`}>
          <img src="/images/favicon.svg" alt="" width={32} height={32} className="h-8 w-8" />
          <span className="text-lg font-semibold text-foreground">{SITE_NAME}</span>
        </Link>
      </div>
    </header>
  );
}
