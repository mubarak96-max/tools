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
          "Startup Rollcall allows up to five screenshots. A calendar full of band names only shows that the app has a calendar. A calendar that shows the buffer between two bookings shows why someone should switch.",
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
