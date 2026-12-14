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
    title: "Why Startup Rollcall is one of the product launch platforms every founder should know",
    description:
      "Startup Rollcall gives each product a free page with a link back to the founder's site. Here is how to make that launch page work for you.",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "paragraph",
        content: [
          "For founders comparing ",
          { strong: "product launch platforms" },
          ", ",
          { text: "Startup Rollcall", href: "https://startuprollcall.com/startup-launch-platform" },
          " has a practical advantage. A free submission gives a product its own page, with a link back to the founder's website. That page stays available after newer launches arrive.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Consider a founder who has built a booking app for rehearsal studios. The studio owner may miss the release entirely. A few weeks later, two bands book the same room. That afternoon, the owner starts looking for a better calendar.",
        ],
      },
      {
        type: "paragraph",
        content: ["Startup Rollcall gives that owner several ways to come across the app."],
      },
      { type: "heading", text: "A launch with more than one entrance" },
      {
        type: "paragraph",
        content: [
          "The latest launches introduce a product to people who like trying new software. Category pages give visitors a narrower starting point. Someone shopping for a particular type of app can also use ",
          { text: "Explore", href: "https://startuprollcall.com/explore" },
          " to filter by pricing, product type or launch date.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Those paths change what a founder should put on the page. The booking app needs a name and a logo. Its most valuable piece of copy might be a line about how it handles the half hour between rehearsals.",
        ],
      },
      {
        type: "quote",
        text: "“Reserve a room and block out setup time before the next band arrives” tells a studio owner exactly what to look for in the demo.",
      },
      { type: "heading", text: "Make the first screenshot earn the click" },
      {
        type: "paragraph",
        content: [
          "Startup Rollcall allows up to five screenshots. A rehearsal calendar full of band names would prove the app has a calendar. A calendar showing the buffer between two bookings would explain why someone should switch.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "A second image could show what the musician sees when a slot is unavailable. Together the images tell both sides of a short story. They also give visitors a reason to follow the website link and try their own schedule.",
        ],
      },
      { type: "heading", text: "Give the launch a second date" },
      {
        type: "paragraph",
        content: [
          "The first date is the day the listing appears. Check the ",
          { text: "launch options", href: "https://startuprollcall.com/pricing" },
          " before tying it to a release announcement. The free plan allows up to 15 days for publication.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "The second date belongs on the founder's calendar. Revisit the page after a few customers have tried the product. Listen for the words they use to describe it. A studio manager might call that buffer a changeover. That single word could make the page clearer to the next buyer.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "A founder can ",
          { text: "submit a product to Startup Rollcall", href: "https://startuprollcall.com/submit" },
          " with the same material used in a good customer demo. The strongest reason to do it is that the next customer can find that explanation on the day the problem matters.",
        ],
      },
    ],
  },
  {
    slug: "discover-new-startups-startup-rollcall",
    title: "Discover new startups before they become popular with Startup Rollcall",
    description:
      "Startup Rollcall's new startups collection surfaces software for warehouses, contractors and public tenders. Here is how to find and test them.",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "paragraph",
        content: [
          "A phone that counts stock, a drawing tool for contractors and a search engine for public tenders all turn up on ",
          { text: "Startup Rollcall", href: "https://startuprollcall.com/new-startups" },
          ". Its ",
          { strong: "new startups" },
          " collection is a useful place to look for software serving trades that rarely share a front page.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "You can browse by the day a product joined the directory. That date records a listing, so an established business with a new product can appear beside a first-time founder. The fun is in finding work you recognize in a field you know little about.",
        ],
      },
      { type: "heading", text: "A stock count in the palm of a hand" },
      {
        type: "paragraph",
        content: [
          { text: "Skladolog", href: "https://startuprollcall.com/product/skladolog" },
          " turns a smartphone into a scanner for warehouse inventory. Anyone who has carried a clipboard down a stockroom aisle can see the appeal.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "The interesting part of a tool like this is what happens when the shelf and the records disagree. A good trial would include a missing box, the same item in two places and a barcode that gets scanned twice. That short exercise tells a warehouse manager more than a polished picture of a full shelf.",
        ],
      },
      { type: "heading", text: "A floor plan that leads to a materials list" },
      {
        type: "paragraph",
        content: [
          { text: "PlumbDraft", href: "https://startuprollcall.com/product/plumbdraft" },
          " brings floor plans and quantity estimates into the same product. It supports US imperial measurements. That detail alone can help a reader decide whether to investigate further.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "A contractor could take a room from a finished project, move one wall in the drawing and check the new material quantities against a hand calculation. One familiar room makes a useful benchmark.",
        ],
      },
      { type: "heading", text: "Public tenders with a price history" },
      {
        type: "paragraph",
        content: [
          { text: "DOME", href: "https://startuprollcall.com/product/dome" },
          " focuses on Indian government tenders. It helps suppliers narrow opportunities by delivery state and look up what a buyer paid previously.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "The listing points to a useful distinction. A supplier can have plenty of leads and still struggle to decide which bid deserves a morning of work. A previous purchase gives the team another fact to consider.",
        ],
      },
      { type: "heading", text: "Build a watchlist with a purpose" },
      {
        type: "paragraph",
        content: [
          "Save the product page for each tool that catches your attention. Beside the link, write down one task you could try with it and the person who knows that task best.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Return to ",
          { text: "Startup Rollcall's categories", href: "https://startuprollcall.com/categories" },
          " when a new problem comes up. A short list of tools paired with real jobs gives you a head start the next time a colleague asks for a recommendation.",
        ],
      },
    ],
  },
  {
    slug: "find-startup-ideas-startup-rollcall",
    title: "How to find startup ideas by exploring Startup Rollcall's latest launches",
    description:
      "Follow one customer's job across two Startup Rollcall listings, find the gap between them and test a small offer before writing software.",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "paragraph",
        content: [
          "One way to ",
          { strong: "find startup ideas" },
          " on ",
          { text: "Startup Rollcall", href: "https://startuprollcall.com/" },
          " is to follow a customer's day across several products. Look for the moment they leave one app and start typing the same information into another.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Construction gives a good example. A contractor might draw a room, estimate materials and send a quote before anyone buys a single window. Each task already has software. The interesting part is what happens when the homeowner changes the plan.",
        ],
      },
      { type: "heading", text: "Follow one job across two listings" },
      {
        type: "paragraph",
        content: [
          "Open ",
          { text: "PlumbDraft", href: "https://startuprollcall.com/product/plumbdraft" },
          " in the design collection. Its listing describes floor plans and material quantities. Then look at ",
          { text: "Roofsyra RSD", href: "https://startuprollcall.com/product/roofsyra-rsd" },
          ", which covers exterior estimates and quotes for work such as windows, doors and siding.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Imagine the homeowner asks for a wider kitchen window after the first quote. The contractor needs to update the drawing, check quantities and tell the customer how the price changes.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Write those steps on paper. Mark who owns each one and which document they need. A sales rep may work from a PDF long after the designer has updated the drawing.",
        ],
      },
      { type: "heading", text: "Turn the loose end into a small offer" },
      {
        type: "paragraph",
        content: [
          "A possible product would compare two versions of a window schedule and draft a change summary for the customer. A useful first version could accept two spreadsheets and flag the rows where size or quantity changed.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "That's a proposal. The listings alone can't tell you whether contractors need it. Both products may already cover part of the job. Read their current documentation, then spend time with someone who prepares quotes.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Ask to see the last change that forced a quote revision. Have the estimator walk through the files, with customer details removed. Pay attention to the step that caused a second call or delayed an order.",
        ],
      },
      { type: "heading", text: "Test the service before writing software" },
      {
        type: "paragraph",
        content: [
          "Offer to prepare the next change summary by hand. Agree on a delivery time and a fee. A contractor who sends another job the following week gives you a reason to investigate further.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "If the real delay comes from getting supplier prices, your idea has changed. Search Startup Rollcall again, this time for tools that help suppliers respond.",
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
          " gives this exercise a clear starting point. Pick a group you can reach. Then let the launch feed show you what that group already has and where to look next.",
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
