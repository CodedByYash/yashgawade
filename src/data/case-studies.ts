/**
 * Draft case studies, one per project in `projects.ts` (matched by slug).
 * Written from what each project actually does; adjust the wording and add
 * screenshots or numbers as they become available.
 */
export type CaseStudy = {
  slug: string;
  /** One-line summary shown on the /projects list. */
  summary: string;
  role: string;
  timeline: string;
  problem: string[];
  approach: { title: string; body: string }[];
  outcome: string[];
  learned: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "stockpilot",
    summary: "Multi-warehouse inventory tracking for small brands, with reorder suggestions that need no ML.",
    role: "Design, frontend, backend",
    timeline: "Sep 2026 – ongoing",
    problem: [
      "Small D2C brands and retailers track stock in spreadsheets or in enterprise tools that cost far more than they need. Spreadsheets drift out of date, two people edit the same row, and nobody notices a product is about to run out until orders are already late.",
      "The goal was an inventory tool that is quick to use, shows what is happening right now, and tells you when to reorder, without enterprise complexity or pricing.",
    ],
    approach: [
      {
        title: "One ledger, one write path",
        body: "Every quantity change is an entry in an append-only stock ledger, and all of them go through a single function wrapped in a MongoDB transaction. Because nothing else can touch quantities, stock can never go negative and every number can be traced back to a movement.",
      },
      {
        title: "Proven under concurrency",
        body: "A test fires 50 simultaneous writes at one product and checks the final quantity, so the transaction guarantee is tested rather than assumed.",
      },
      {
        title: "Real order flows",
        body: "Purchase orders support partial receipts, and sales orders support partial fulfilment with implicit backorders, so the system matches how goods actually arrive and ship.",
      },
      {
        title: "Reorder help without ML",
        body: "Reorder suggestions come from sales velocity (how fast something sells against what is on hand), turned into plain-English advice. No model training or extra infrastructure.",
      },
      {
        title: "Usable on the warehouse floor",
        body: "The app is an installable PWA with camera barcode scanning (react-zxing), so staff can look up an item or record a stock movement from a phone.",
      },
    ],
    outcome: [
      "A working multi-warehouse platform with products, warehouses, purchase and sales orders, low-stock alerts and a live dashboard, deployed on Vercel.",
      "A stock model whose consistency is covered by an automated concurrency test.",
      "The base for a second project: an MCP server that lets an AI assistant operate the same inventory.",
    ],
    learned: [
      "Putting the rule in one place (a single transactional write function) is simpler and safer than checking it in many places.",
      "Test the failure you are afraid of, not only the happy path.",
    ],
  },
  {
    slug: "stockpilot-mcp",
    summary: "An MCP server that lets Claude check stock, forecast reorders and create purchase orders in plain English.",
    role: "Design and development",
    timeline: "Oct 2026 – ongoing",
    problem: [
      "Dashboards are great for looking things up, but asking a simple question like which items need reordering still means clicking through screens. I wanted to see whether an AI assistant could operate the inventory app safely through its real API.",
      "The risk is obvious: an assistant that guesses IDs or invents values can create wrong purchase orders. The server had to make the safe path the only path.",
    ],
    approach: [
      {
        title: "A small, typed tool surface",
        body: "The inventory API is exposed as 8 tools, 5 read-only and 3 that write, each with Zod-validated inputs, so the assistant can only do what the tools allow.",
      },
      {
        title: "Names instead of IDs",
        body: "Resolver layers let a user say a SKU, a warehouse name or a PO number. Unknown or ambiguous names fail before anything is created, and the error suggests the likely matches.",
      },
      {
        title: "All rules stay in the API",
        body: "The server authenticates with a dedicated service account through a Bearer-token path added to the API's auth middleware. Business logic is not copied into the server, so it cannot drift.",
      },
      {
        title: "Tested like a real client",
        body: "The compiled server is started as a child process over stdio and driven end to end, checking that real business-rule errors, such as over-receiving a purchase order, reach the client intact.",
      },
    ],
    outcome: [
      "A deployed MCP server that works with Claude Desktop: check stock, forecast reorders, create and receive purchase orders by asking.",
      "Became the worked example for the MCP post in the blog series.",
    ],
    learned: [
      "Good tools are narrow and forgiving of how people talk, strict about what they will actually execute.",
      "Letting the existing API enforce the rules keeps an AI integration honest.",
    ],
  },
  {
    slug: "community-app",
    summary: "A Discord-style team chat with real-time text, audio and video channels.",
    role: "Full-stack developer",
    timeline: "Oct 2026",
    problem: [
      "Teams need one place to talk in text, voice and video, with control over who can do what. I built this to learn how real-time products hold together: sockets, media, permissions and auth working at the same time.",
    ],
    approach: [
      {
        title: "Real-time channels",
        body: "Text, audio and video channels use Socket.io for one-to-one and group communication, with a polling fallback when WebSockets are not available.",
      },
      {
        title: "Roles and invites",
        body: "Role-based access control covers kicking members and changing roles, and servers are joined through unique invite links. Authentication is handled by Clerk.",
      },
      {
        title: "Rich messages",
        body: "Messages can be edited and deleted with live updates, and files are attached through UploadThing.",
      },
      {
        title: "Responsive UI",
        body: "Built with Tailwind CSS and shadcn/ui, with dark and light modes and a layout that works across devices.",
      },
    ],
    outcome: [
      "A deployed, working team-chat app with real-time messaging, media channels, file attachments and permissions.",
      "A solid grounding in real-time state, auth and database modelling (Prisma and MySQL) that I reused in later projects.",
    ],
    learned: [
      "Real-time features are mostly about keeping state consistent across clients, not about sending messages.",
      "Permissions are easier to get right when they are designed before the UI.",
    ],
  },
  {
    slug: "taskito",
    summary: "A task manager for planning and reviewing your day, with every backend API written by hand.",
    role: "Full-stack developer",
    timeline: "Dec 2026 – ongoing",
    problem: [
      "Most to-do apps either do too little or bury the day under features. I wanted a focused task manager for planning the day and looking back on it, and a project where I write the whole backend myself instead of leaning on a backend-as-a-service.",
    ],
    approach: [
      {
        title: "Own the backend",
        body: "Every API route is written from scratch in Next.js on Prisma and PostgreSQL, so data modelling, validation and error handling are all explicit.",
      },
      {
        title: "Real authentication",
        body: "Sign-in uses NextAuth, with Google and GitHub providers alongside the app's own accounts.",
      },
      {
        title: "Shipped",
        body: "Deployed on Vercel, so it is a live product rather than a local exercise.",
      },
    ],
    outcome: [
      "A deployed full-stack task manager with authentication and a hand-built API.",
      "More features are planned; see the repository for current status.",
    ],
    learned: [
      "Writing the API by hand makes the shape of the data obvious and the UI simpler.",
    ],
  },
  {
    slug: "portfolio",
    summary: "This site: a portfolio that doubles as a library of components and blocks with their source.",
    role: "Design and development",
    timeline: "Oct 2026 – ongoing",
    problem: [
      "A normal portfolio is a list of claims. I wanted one that shows the work: motion, craft and code that a visitor can inspect, while still reading well in a minute.",
    ],
    approach: [
      {
        title: "Designed first, then built",
        body: "The layout, light and dark themes and the blog pages were designed in Figma, then built with Next.js, React and Tailwind using shared design tokens.",
      },
      {
        title: "Components and blocks as a registry",
        body: "Everything on the page is also listed on the Components and Blocks pages with a live preview, install steps, props and the source, so visitors can copy what they like.",
      },
      {
        title: "Motion with restraint",
        body: "Animations use Motion, respect reduced-motion settings, and are checked against real performance rather than added everywhere. Dot-matrix blocks draw on canvas.",
      },
      {
        title: "A blog that is part of the system",
        body: "An MDX blog engine with series, tag filters, RSS, an automatic table of contents and reusable article components, plus a Ctrl+K search across everything.",
      },
    ],
    outcome: [
      "A live site with a home page, blog, component library and block library, in light and dark themes.",
      "A growing set of components to share publicly, one at a time.",
    ],
    learned: [
      "Pinning a dependency version can be the right call when a library update silently changes animation behaviour.",
      "Detail work (hover states, spacing, empty states) is what makes a page feel finished.",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
