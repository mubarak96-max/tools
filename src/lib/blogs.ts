export type InlineSegment = string | { text: string; href: string; strong?: boolean } | { strong: string };

export type BlogBlock =
  | { type: "paragraph"; content: InlineSegment[] }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  blocks: BlogBlock[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "best-platforms-to-list-saas-product",
    title: "10 Best Platforms to List Your SaaS Product in 2026",
    description:
      "Product Hunt, Startup Fame, Startup Rollcall and 7 more places to list a SaaS product or startup, with what each one is best for and how to submit.",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "paragraph",
        content: [
          "The best ",
          { strong: "platforms to list a SaaS product" },
          " are ",
          { text: "Product Hunt", href: "https://www.producthunt.com/" },
          ", Startup Fame and ",
          { text: "Startup Rollcall", href: "https://startuprollcall.com/" },
          ". Each one puts your product in front of people looking for new tools. Each one also gives you a page that links to your website.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "A launch post drops off the front page within a day. A ",
          { strong: "directory listing" },
          " stays up and brings in buyers who search for a tool months later. You need both.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Below are 10 platforms in order. For each one you get who it suits, how visitors find you and where to submit. The last two sections cover which to do first and the material to prepare once for all ten.",
        ],
      },
      { type: "heading", text: "1. Product Hunt" },
      {
        type: "paragraph",
        content: [
          { strong: "Best for:" },
          " a launch day in front of early adopters, makers and investors.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Product Hunt ranks new products on a daily leaderboard. Your launch day decides most of the result, so pick the date in advance. Prepare the tagline, gallery and first comment before the day starts, then reply to every question. The product page stays up after the day ends and keeps collecting reviews.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Submit at ",
          { text: "producthunt.com/posts/new", href: "https://www.producthunt.com/posts/new" },
          ".",
        ],
      },
      { type: "heading", text: "2. Startup Fame" },
      {
        type: "paragraph",
        content: [
          { strong: "Best for:" },
          " a standing listing next to other new startups.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Startup Fame is a startup directory. Each product gets its own page with a description and a link to its website. Founders use it to add one more page that names their product and points to it. Check its submit page for the current free and paid options before you plan your dates.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Submit at ",
          { text: "startupfa.me", href: "https://startupfa.me/" },
          ".",
        ],
      },
      { type: "heading", text: "3. Startup Rollcall" },
      {
        type: "paragraph",
        content: [
          { strong: "Best for:" },
          " a free, permanent product page that buyers find through categories and filters.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Every product on Startup Rollcall gets a permanent page and a followed backlink to its website. The free plan goes live within 15 days, and you choose the launch date from 15 days out. Instant launch costs $15 and goes live the day you submit. Launch plus review costs $49: the team tests your product, writes a review and adds a second followed link.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Visitors reach your page from the latest launches on the home page, from ",
          { text: "79 categories", href: "https://startuprollcall.com/categories" },
          " and from the ",
          { text: "Explore page", href: "https://startuprollcall.com/explore" },
          ". The form asks for a description of at least 300 characters. It also asks who the product is for, the problem it solves and what makes it different, each in at least 40 characters. Write those three answers well and the page explains your product to a buyer who has never heard of it.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Submit at ",
          { text: "startuprollcall.com/submit", href: "https://startuprollcall.com/submit" },
          ". If you use Claude Code or Codex, you can also submit through its MCP server at startuprollcall.com/mcp.",
        ],
      },
      { type: "heading", text: "4. BetaList" },
      {
        type: "paragraph",
        content: [
          { strong: "Best for:" },
          " pre-launch and early-stage startups that want a waitlist.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "BetaList shows early-stage startups to people who sign up to try new products before release. List here before your public launch. The people who join your waitlist become your first testers and your first Product Hunt supporters.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Submit at ",
          { text: "betalist.com/submit", href: "https://betalist.com/submit" },
          ".",
        ],
      },
      { type: "heading", text: "5. Hacker News (Show HN)" },
      {
        type: "paragraph",
        content: [
          { strong: "Best for:" },
          " developer tools and technical products.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "A Show HN post starts its title with \"Show HN:\" and links to something readers can try. The readers are developers and technical founders, and they ask direct questions. Write plainly: what you built, why and how it works. Stay in the thread and answer every comment.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Submit at ",
          { text: "news.ycombinator.com/submit", href: "https://news.ycombinator.com/submit" },
          ".",
        ],
      },
      { type: "heading", text: "6. G2" },
      {
        type: "paragraph",
        content: [
          { strong: "Best for:" },
          " B2B SaaS products with paying customers who can leave reviews.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "G2 is a software review site that buyers use to compare tools before they buy. The vendor profile is free. A profile with no reviews does little, so create it once you have customers, then ask your happiest ones to review you.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Create a profile at ",
          { text: "sell.g2.com/create-a-profile", href: "https://sell.g2.com/create-a-profile" },
          ".",
        ],
      },
      { type: "heading", text: "7. Capterra" },
      {
        type: "paragraph",
        content: [
          { strong: "Best for:" },
          " software sold to small and mid-sized businesses.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Capterra belongs to Gartner Digital Markets, along with GetApp and Software Advice. One application lists your product on all three sites. Buyers filter by category, features and price, so fill in every field the form offers.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Apply at ",
          {
            text: "Gartner Digital Markets",
            href: "https://www.gartner.com/en/digital-markets/Role-Selection",
          },
          ".",
        ],
      },
      { type: "heading", text: "8. AlternativeTo" },
      {
        type: "paragraph",
        content: [
          { strong: "Best for:" },
          " products that replace a well-known tool.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "People open AlternativeTo when they want to leave a tool they already use. List your product as an alternative to the tools you replace, and it appears on their pages. The listing is free, and a moderator reviews it in 1-5 days.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Submit at ",
          { text: "alternativeto.net/manage-item", href: "https://alternativeto.net/manage-item/" },
          ".",
        ],
      },
      { type: "heading", text: "9. SaaSHub" },
      {
        type: "paragraph",
        content: [
          { strong: "Best for:" },
          " SaaS products in a category with established competitors.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "SaaSHub gives each product a page, an alternatives list and comparison pages against similar tools. The free listing takes 2-4 weeks. A paid option speeds it up. Submit early so the wait ends before your main launch.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Submit at ",
          { text: "saashub.com/submit", href: "https://www.saashub.com/submit" },
          ".",
        ],
      },
      { type: "heading", text: "10. Indie Hackers" },
      {
        type: "paragraph",
        content: [
          { strong: "Best for:" },
          " bootstrapped founders who want feedback and early users.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Indie Hackers is a community of founders who build in public. A post that shares real numbers, such as signups, revenue or a pricing test, gets more replies than an announcement. Ask for feedback on one specific thing, such as your pricing page, and you get answers you can act on.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Join at ",
          { text: "indiehackers.com", href: "https://www.indiehackers.com/" },
          ".",
        ],
      },
      { type: "heading", text: "Which platform should you list on first?" },
      {
        type: "paragraph",
        content: [
          "Submit to the platforms with a waiting period first. Then plan your launch days, and add review sites once you have customers.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Week one: submit to Startup Rollcall, SaaSHub, AlternativeTo, Startup Fame and BetaList. The free Startup Rollcall and SaaSHub listings take 15 days and 2-4 weeks, so they go live around your main launch. Weeks three to four: launch on Product Hunt and post a Show HN on a different day, so you can answer both audiences. After your first customers: create G2 and Capterra profiles and ask for reviews. Post on Indie Hackers whenever you have numbers or a lesson to share.",
        ],
      },
      { type: "heading", text: "What to prepare before you submit" },
      {
        type: "paragraph",
        content: [
          "Every platform asks for the same material in different lengths. Write it once in one document and copy from it:",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Copy:" },
          " a tagline under 60 characters, a description under 160 characters and a longer description of at least 300 characters. Add one sentence each on who the product is for, the problem it solves and what makes it different.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Images:" },
          " a 512x512 PNG logo, a 1200x630 social image and three 1280x800 screenshots. Put the screenshot that shows your main feature first.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Details:" },
          " pricing, the platforms the product runs on, two or three categories, the tools you replace and a role email such as press@yourdomain.com. A role email keeps your personal address off the sites that copy directory data.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Keep a simple log of each platform, the date you submitted and the live URL. It shows you which listings are still waiting and which ones send traffic. To start with a free listing that stays up for good, ",
          { text: "submit your product to Startup Rollcall", href: "https://startuprollcall.com/submit" },
          " today.",
        ],
      },
    ],
  },
  {
    slug: "startup-rollcall-product-launch-platforms",
    title: "Why Startup Rollcall belongs on every founder's list of product launch platforms",
    description:
      "Startup Rollcall gives each product a free page with a link to your website. Here is how to set up that page so buyers find it and understand it.",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "paragraph",
        content: [
          "If you are comparing ",
          { strong: "product launch platforms" },
          ", ",
          { text: "Startup Rollcall", href: "https://startuprollcall.com/startup-launch-platform" },
          " has one clear benefit. A free submission gives your product its own page with a link to your website. The page stays up after newer launches go live.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "This matters because most buyers look for a product when they have a problem, not on your launch day. Say you build a booking app for rehearsal studios. A studio owner misses your launch. Weeks later, two bands book the same room, and the owner starts searching for a better calendar. Your page is still there for them to find.",
        ],
      },
      { type: "heading", text: "How people find your page" },
      {
        type: "paragraph",
        content: [
          "Visitors reach a product on Startup Rollcall in three ways. The latest launches show new products to people who like trying new software. Category pages list products by type. ",
          { text: "Explore", href: "https://startuprollcall.com/explore" },
          " lets visitors filter by pricing, product type or launch date.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Many visitors arrive from a category or a filter, so your page must say what problem the product solves. A name and a logo are not enough. For the booking app, the most useful line explains how it handles the half hour between rehearsals.",
        ],
      },
      {
        type: "quote",
        text: "“Reserve a room and block out setup time before the next band arrives.” This line tells a studio owner what the app does and what to check in the demo.",
      },
      { type: "heading", text: "Put the most useful screenshot first" },
      {
        type: "paragraph",
        content: [
          "Startup Rollcall asks for a few images with each listing. A calendar full of band names only shows that the app has a calendar. A calendar that shows the buffer between two bookings shows why someone should switch.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Use the second screenshot for what a musician sees when a slot is taken. The two images show both sides of a booking. They also give visitors a reason to click your website link and try the app.",
        ],
      },
      { type: "heading", text: "Plan two dates" },
      {
        type: "paragraph",
        content: [
          "The first date is when the listing goes live. Check the ",
          { text: "launch options", href: "https://startuprollcall.com/pricing" },
          " before you tie it to a release announcement. On the free plan, publication can take up to 15 days.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "The second date is a review, a few weeks later, after customers have used the product. Write down the words they use. A studio manager might call the buffer a “changeover”. Put that word on your page so the next buyer understands it faster.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "To list your product, ",
          { text: "submit a product to Startup Rollcall", href: "https://startuprollcall.com/submit" },
          " with the same material you use in a customer demo. The page then stays available for the customer who has the problem next month.",
        ],
      },
    ],
  },
  {
    slug: "discover-new-startups-startup-rollcall",
    title: "Discover new startups before they become popular with Startup Rollcall",
    description:
      "Startup Rollcall's new startups collection lists software for warehouses, contractors and public tenders. Here is how to find these tools and test them.",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "paragraph",
        content: [
          { text: "Startup Rollcall", href: "https://startuprollcall.com/new-startups" },
          " has a ",
          { strong: "new startups" },
          " collection with software for trades that get little attention, such as warehouses, contractors and public tenders. Below are three examples and a way to test each one.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "You can browse products by the day they joined the directory. That date is when the listing was added, not when the company started. So an established business with a new product can appear next to a first-time founder.",
        ],
      },
      { type: "heading", text: "Skladolog: count warehouse stock with a phone" },
      {
        type: "paragraph",
        content: [
          { text: "Skladolog", href: "https://startuprollcall.com/product/skladolog" },
          " turns a smartphone into a scanner for warehouse inventory. If your team counts stock with a clipboard today, this is a tool to try.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "To test it, check what happens when the shelf and the records don't match. Include a missing box, the same item in two places and a barcode scanned twice. This test tells a warehouse manager more than a demo of a full shelf.",
        ],
      },
      { type: "heading", text: "PlumbDraft: floor plans and material quantities in one tool" },
      {
        type: "paragraph",
        content: [
          { text: "PlumbDraft", href: "https://startuprollcall.com/product/plumbdraft" },
          " combines floor plans and quantity estimates. It supports US imperial measurements, so it fits teams that work in feet and inches.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "To test it, take a room from a finished project. Move one wall in the drawing, then compare the new material quantities with your own calculation.",
        ],
      },
      { type: "heading", text: "DOME: Indian government tenders with past prices" },
      {
        type: "paragraph",
        content: [
          { text: "DOME", href: "https://startuprollcall.com/product/dome" },
          " covers Indian government tenders. Suppliers can filter tenders by delivery state and see what a buyer paid before.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "For most suppliers, finding tenders is not the hard part. Deciding which bid is worth a morning of work is. A buyer's past price gives the team one more fact to decide with.",
        ],
      },
      { type: "heading", text: "Keep a watchlist" },
      {
        type: "paragraph",
        content: [
          "Save the product page of each tool you want to try. Next to each link, write one task to test and the person on your team who knows that task best.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "When a new problem comes up, check ",
          { text: "Startup Rollcall's categories", href: "https://startuprollcall.com/categories" },
          ". With your list ready, you have an answer the next time a colleague asks which tool to use.",
        ],
      },
    ],
  },
  {
    slug: "find-startup-ideas-startup-rollcall",
    title: "How to find startup ideas by exploring Startup Rollcall's latest launches",
    description:
      "Follow one customer's job across two Startup Rollcall listings, find the gap between them and test a paid offer by hand before you write software.",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "paragraph",
        content: [
          "One way to ",
          { strong: "find startup ideas" },
          " on ",
          { text: "Startup Rollcall", href: "https://startuprollcall.com/" },
          " is to follow one customer through several products. Look for the point where they leave one app and type the same information into another. That gap can become a product.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Take construction. A contractor draws a room, estimates materials and sends a quote before anyone buys a window. Each of these tasks already has software. The problem starts when the homeowner changes the plan.",
        ],
      },
      { type: "heading", text: "Follow one job across two listings" },
      {
        type: "paragraph",
        content: [
          "Open ",
          { text: "PlumbDraft", href: "https://startuprollcall.com/product/plumbdraft" },
          " in the design collection. It handles floor plans and material quantities. Then open ",
          { text: "Roofsyra RSD", href: "https://startuprollcall.com/product/roofsyra-rsd" },
          ", which handles exterior estimates and quotes for windows, doors and siding.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Say the homeowner asks for a wider kitchen window after the first quote. The contractor must update the drawing, recheck the quantities and send the customer a new price.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Write these steps down. Next to each one, note who does it and which file they use. You may find that the sales rep still works from an old PDF after the designer has updated the drawing.",
        ],
      },
      { type: "heading", text: "Turn the gap into a small offer" },
      {
        type: "paragraph",
        content: [
          "One possible product compares two versions of a window schedule and writes a change summary for the customer. A first version could take two spreadsheets and flag the rows where size or quantity changed.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "This is only an idea. The listings can't tell you if contractors need it, and both products may already cover part of the job. Read their current documentation, then talk to someone who prepares quotes.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Ask them to show you the last change that forced a new quote. Have them walk you through the files, with customer details removed. Note the step that caused a second call or delayed an order.",
        ],
      },
      { type: "heading", text: "Test it by hand before you write software" },
      {
        type: "paragraph",
        content: [
          "Offer to write the next change summary by hand. Agree on a delivery time and a fee. If the contractor sends you another job the next week, the idea is worth more work.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "If the real delay turns out to be waiting for supplier prices, you have a different idea. Search Startup Rollcall again for tools that help suppliers reply.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "The ",
          {
            text: "Founder Playbook's chapter on finding an idea",
            href: "https://startuprollcall.com/playbook#find-a-startup-idea",
          },
          " gives you a starting point. Pick a group of customers you can reach. Then use the launch feed to see which tools they already have and where the gaps are.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function formatBlogDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
