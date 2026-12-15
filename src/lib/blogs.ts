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
    slug: "validate-startup-idea-before-code",
    title: "How to Validate a Startup Idea Before You Write Code",
    description:
      "Validate a startup idea by selling the result by hand to five people who have the problem. Five steps, the questions to ask and when to stop.",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "paragraph",
        content: [
          "To ",
          { strong: "validate a startup idea" },
          " before you write code, sell the result by hand. Find five people who have the problem. Offer to solve it for a fee, then deliver it yourself with spreadsheets, email and tools that already exist. If they pay and come back, build the software.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Interviews and signups tell you people are interested. ",
          { strong: "Payment and repeat orders" },
          " tell you they need it. This guide covers what counts as validation, the five steps and how long the process takes.",
        ],
      },
      { type: "heading", text: "What counts as validation?" },
      {
        type: "paragraph",
        content: [
          "An idea is validated when a person with the problem gives you something that costs them: money, their real files or their time, and then asks for more. Anything less is a weak signal.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Weak signals:" },
          " compliments, \"I'd use that\", likes on a post and waitlist signups. They cost the person nothing.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Strong signals:" },
          " a payment, a pre-order, a customer who sends you their real data, and a customer who asks when the next one is ready.",
        ],
      },
      { type: "heading", text: "Step 1: Write the problem in one sentence" },
      {
        type: "paragraph",
        content: [
          "Use this format: [customer] loses [time or money] when [moment]. The moment matters most, because it tells you when to ask about the problem and what to offer.",
        ],
      },
      {
        type: "quote",
        text: "\"A contractor loses half a day when a homeowner changes the window sizes after the first quote.\"",
      },
      {
        type: "paragraph",
        content: [
          "If you can't name the customer or the moment, you have a topic, not a problem. Go back to the work people do and look for the step they repeat.",
        ],
      },
      { type: "heading", text: "Step 2: Find five people who have the problem" },
      {
        type: "paragraph",
        content: [
          "Start with people you can reach this week: former colleagues, friends in the trade and local businesses. Search LinkedIn for the job title in your sentence. Join the forums and groups where that job talks shop.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Check which tools these people already use. ",
          { text: "Startup Rollcall's categories", href: "https://startuprollcall.com/categories" },
          " show products for warehouses, contractors and other trades. Each listing tells you who it is for, which points you to the customers and to the gaps between tools.",
        ],
      },
      { type: "heading", text: "Step 3: Ask about the last time it happened" },
      {
        type: "paragraph",
        content: [
          "Ask about past events, not future plans. People can describe what they did last Tuesday. They can't predict what they would buy.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Ask these five questions: Walk me through the last time this happened. What did you do next? How long did it take? What did it cost you? What have you tried to fix it?",
        ],
      },
      {
        type: "quote",
        text: "Ask \"Show me the last quote you had to redo\", not \"Would you use a tool that redoes quotes?\" The first gets you a file. The second gets you a polite yes.",
      },
      {
        type: "paragraph",
        content: [
          "Write down the exact words they use. If three of five people describe the same step without your prompting, you have found the problem.",
        ],
      },
      { type: "heading", text: "Step 4: Sell a manual version" },
      {
        type: "paragraph",
        content: [
          "At the end of each conversation, offer to solve the next case yourself. Name three things: the result, the delivery time and a fixed fee. For example: \"Send me the old and new window schedule. Within one working day, I'll send a change summary for your customer. The fee is fixed per job.\"",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Deliver it with whatever works: a spreadsheet, a shared folder, email. Time each step. That log becomes the plan for your first version, because the slowest step is the one to automate first.",
        ],
      },
      { type: "heading", text: "Step 5: Decide with a number you set in advance" },
      {
        type: "paragraph",
        content: [
          "Before the first conversation, write down what result means \"build it\". For example: three of five people pay for the manual version, and two order again within a month. Set the number first, so a few kind replies don't change your mind later.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Then read the result. If you hit the number, build. If people paid once but did not return, the problem is rare or your offer is wrong, so change one of them and test again. If nobody paid, the problem is not worth their money. Pick a new sentence and start at step 1.",
        ],
      },
      { type: "heading", text: "How long does validation take?" },
      {
        type: "paragraph",
        content: [
          "Plan for two to four weeks. That is enough time for five conversations, a few paid jobs and one chance for a repeat order. If you can't book five conversations in two weeks, that tells you something too: you can't reach these customers, and selling software to them later will be harder.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "For a way to pick the problem in the first place, read ",
          { text: "how to find startup ideas", href: "/blogs/find-startup-ideas-startup-rollcall" },
          " and the ",
          {
            text: "Founder Playbook's chapter on finding an idea",
            href: "https://startuprollcall.com/playbook#find-a-startup-idea",
          },
          ".",
        ],
      },
    ],
  },
  {
    slug: "what-to-build-in-mvp",
    title: "What to Build in Your MVP and What to Leave Out",
    description:
      "An MVP does one job for one type of customer from start to finish. What to build, what to leave out and three questions to decide each feature.",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "paragraph",
        content: [
          "Your ",
          { strong: "MVP" },
          " should do one job for one type of customer from start to finish, and nothing else. Build the step customers pay for. Leave out everything you can do by hand, buy from another tool or add after your first ten customers.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Most first versions take too long because they include features for customers who don't exist yet. This guide shows what an MVP is, what to build, what to leave out and how to know it is ready to ship. It uses one example from start to finish.",
        ],
      },
      { type: "heading", text: "What is an MVP?" },
      {
        type: "paragraph",
        content: [
          "An MVP (minimum viable product) is the smallest version of your product that a customer will use and pay for to get one result. A demo shows the result. A prototype tests a design. An MVP delivers the result to a real customer.",
        ],
      },
      { type: "heading", text: "Start from the manual version" },
      {
        type: "paragraph",
        content: [
          "If you ",
          { text: "validated the idea by hand", href: "/blogs/validate-startup-idea-before-code" },
          ", you already have the plan. List each step you did for paying customers and how long it took. Build the step that took the longest or went wrong most often. Keep doing the rest by hand.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Take a tool that writes change summaries for contractors. When a homeowner changes a window size, the contractor needs a summary of what changed and the new price. Done by hand, the job had four steps: collect the old and new window schedules, compare them row by row, write the summary and send it with an invoice.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Comparing the rows took most of the time and caused most of the mistakes. That is the MVP: upload two spreadsheets, flag the rows where size or quantity changed, and export a summary. Collecting files and sending invoices stay manual.",
        ],
      },
      { type: "heading", text: "What to build" },
      {
        type: "paragraph",
        content: [
          { strong: "The core job, start to finish." },
          " A customer must get the result without you on a call. In the example, that means upload, compare and export all work.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "The input customers already have." },
          " Accept the file format they use today, even if it is messy. If contractors send Excel files, read Excel files. Don't ask them to retype data into your form.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "The output they hand to someone else." },
          " The summary goes to a homeowner, so it must be clear enough to send without editing. This is the part the customer judges you on.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "A way to reach you." },
          " Put your email on every screen. Early customers find the bugs, and you want those reports.",
        ],
      },
      { type: "heading", text: "What to leave out" },
      {
        type: "paragraph",
        content: [
          { strong: "Team accounts and roles." },
          " One login per customer is enough. Add teams when a customer asks to invite a colleague.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Integrations." },
          " Each one adds an API to maintain. Use file uploads until several customers ask for the same connection.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Settings." },
          " Pick sensible defaults and change them for each customer by hand. A settings page answers questions nobody has asked yet.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Admin dashboards." },
          " Read your database directly. You have ten customers, not ten thousand.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Automated billing." },
          " Send a payment link or an invoice. Build subscriptions when invoicing by hand takes you more than an hour a month.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "A mobile app and onboarding tours." },
          " Make the web app work on a phone screen. Walk your first customers through it yourself, and you learn where they get stuck.",
        ],
      },
      { type: "heading", text: "Which features does your MVP need?" },
      {
        type: "paragraph",
        content: [
          "Ask three questions about each feature. Keep it only if the answer to the first is yes, or the answers to the second and third are no and yes.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "1. Does the customer fail the job without it?" },
          " If the export breaks, the contractor can't send the summary. Build it.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "2. Can I do it by hand for the first ten customers?" },
          " Adding a company logo to the summary takes you two minutes per customer. Do it by hand.",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "3. Did a paying customer ask for it twice?" },
          " One request is an idea. Two requests from people who pay is a feature.",
        ],
      },
      { type: "heading", text: "How do you know the MVP is ready?" },
      {
        type: "paragraph",
        content: [
          "It is ready when one customer completes the job on their own, gets a result they use, and pays. Ship it then, even if the design is plain. Write down the next three requests you hear. That list, not your own plans, decides version two.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "For the steps before and after the first version, see the ",
          { text: "Founder Playbook", href: "https://startuprollcall.com/playbook" },
          ".",
        ],
      },
    ],
  },
  {
    slug: "choose-software-small-business",
    title: "How to Choose Software for a Small Business",
    description:
      "Choose software for a small business by naming one task, testing two or three tools on real data and counting the cost of switching before price.",
    publishedAt: "2026-12-15",
    blocks: [
      {
        type: "paragraph",
        content: [
          "To ",
          { strong: "choose software for a small business" },
          ", start with one task that costs you time today. Test two or three tools on your own real data. Count the cost of switching before you compare prices.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Most bad software choices happen because someone watched a demo with clean sample data. Your data is not clean. This guide covers six steps, the questions to ask each vendor and the ",
          { strong: "warning signs" },
          " to watch for in a free trial.",
        ],
      },
      { type: "heading", text: "Step 1: Name the task and the person who does it" },
      {
        type: "paragraph",
        content: [
          "Write one sentence: \"[Person] spends [time] on [task] every [week or month].\" For example: \"Our warehouse lead spends six hours a month counting stock with a clipboard.\"",
        ],
      },
      {
        type: "paragraph",
        content: [
          "The person in that sentence tests the tools and makes the final call. They know the edge cases. The owner who signs the invoice often does not.",
        ],
      },
      { type: "heading", text: "Step 2: Write five must-haves or fewer" },
      {
        type: "paragraph",
        content: [
          "A long list of requirements makes every tool look the same. Keep five or fewer, and make each one something you can check in a trial:",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Your data:" },
          " it imports the files you have today. ",
          { strong: "Your devices:" },
          " it works on the phones or computers your staff already use. ",
          { strong: "Your exit:" },
          " it exports all your data in a standard format. ",
          { strong: "Your size:" },
          " the price fits your current team and a team twice its size. ",
          { strong: "Your hours:" },
          " support answers during your working day.",
        ],
      },
      { type: "heading", text: "Step 3: Find two or three candidates" },
      {
        type: "paragraph",
        content: [
          "Ask two or three businesses in your trade what they use and what annoys them about it. Search for \"[task] software for [your industry]\". Browse ",
          { text: "Startup Rollcall's categories", href: "https://startuprollcall.com/categories" },
          " for newer tools built for one trade. They often fit a narrow task better than a general tool does.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Stop at three. More than three turns the test into a research project, and the person doing the task has a day job.",
        ],
      },
      { type: "heading", text: "Step 4: Test each tool on real data and edge cases" },
      {
        type: "paragraph",
        content: [
          "Use one real week of your own work, not the sample data. Then test the cases that go wrong today. For a stock count tool, that means a missing box, the same item on two shelves and a barcode scanned twice.",
        ],
      },
      {
        type: "quote",
        text: "A tool that handles your worst Tuesday is worth more than one that looks good on a demo.",
      },
      {
        type: "paragraph",
        content: [
          "Have the person from step 1 run every test. Ask them one question at the end: would you use this every day? A no ends the test, whatever the price.",
        ],
      },
      { type: "heading", text: "What does switching software cost?" },
      {
        type: "paragraph",
        content: [
          "The monthly price is the smallest part of the cost. Add up five other items before you compare tools:",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "Moving your data:" },
          " hours to clean and import old records. ",
          { strong: "Training:" },
          " hours per person, multiplied by the number of people. ",
          { strong: "Running two systems:" },
          " the weeks when staff keep the old tool as a backup. ",
          { strong: "Price at your real size:" },
          " the monthly fee for every user who needs a login, not the starting tier. ",
          { strong: "Price after year one:" },
          " some tools discount the first year, so ask what you pay in year two.",
        ],
      },
      { type: "heading", text: "Step 5: Ask the vendor five questions" },
      {
        type: "paragraph",
        content: [
          "Send these by email and keep the answers in writing:",
        ],
      },
      {
        type: "paragraph",
        content: [
          "1. Can I export all my data, and in what format? 2. What happens to my data if I cancel? 3. What will I pay with twice as many users? 4. Who answers support, and how fast? 5. Which features in the demo are available today, and which are planned?",
        ],
      },
      {
        type: "paragraph",
        content: [
          "How fast and how clearly they reply tells you what support will be like after you pay.",
        ],
      },
      { type: "heading", text: "Step 6: Watch for warning signs in the free trial" },
      {
        type: "paragraph",
        content: [
          "Drop a tool, or ask more questions, if you see any of these:",
        ],
      },
      {
        type: "paragraph",
        content: [
          { strong: "No export." },
          " If you can't get your data out, leaving later costs you everything you entered. ",
          { strong: "Hard to cancel." },
          " A trial that needs a card and has no cancel button shows how the vendor treats paying customers. ",
          { strong: "Demo-only features." },
          " The feature you need appears in the sales call but not in your trial account. ",
          { strong: "Hidden pricing." },
          " \"Contact us for pricing\" for a five-person team usually means a long sales process. ",
          { strong: "Slow trial support." },
          " If nobody replies while they are trying to win you, expect less after you pay.",
        ],
      },
      { type: "heading", text: "Should you choose a new startup or an established tool?" },
      {
        type: "paragraph",
        content: [
          "Choose a new startup when it does your specific task better and passes the export test. Choose an established tool when the task is common, such as payroll or accounting, and a mistake is expensive.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "A young company often answers support email from the founder and builds what you ask for. The risk is that it shuts down. Data export covers that risk: if you can take your data with you, a shutdown costs you a move, not your records. To see what new tools exist for your task, browse ",
          { text: "Startup Rollcall's new startups", href: "https://startuprollcall.com/new-startups" },
          ".",
        ],
      },
    ],
  },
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
