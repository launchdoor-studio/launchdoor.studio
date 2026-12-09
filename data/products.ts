export type Shot = {
  src: string;
  alt: string;
  /** Intrinsic size, used for layout and next/image. */
  width: number;
  height: number;
};

/**
 * How a product is pictured on tiles and detail pages.
 * - phones: portrait App Store screenshots, fanned out
 * - window: a landscape app screenshot bleeding off the tile edge
 * - mockup: the product's coded mockup (components/product-ui) in a window
 * - cover: an image that fills the tile, optionally with a phone on top
 * - art: an illustration or icon centered on the tint
 * - wordmark: a typographic placeholder, for products not yet launched
 */
export type ProductVisual =
  | { kind: "phones"; shots: Shot[] }
  | {
      kind: "window";
      shot: Shot;
      dark?: boolean;
      /** A macOS window capture with its own corners and shadow: don't clip it. */
      native?: boolean;
    }
  | { kind: "mockup" }
  | { kind: "cover"; shot: Shot; overlay?: Shot }
  | { kind: "art"; shot: Shot }
  | { kind: "wordmark" };

export type Product = {
  slug: string;
  name: string;
  /** One short line. Visuals do the rest. */
  tagline: string;
  platforms: string[];
  link: string;
  status?: "Coming soon" | "Beta";
  logo: string;
  /** The logo is a mark, not a full-bleed app icon: pad it inside its tile. */
  logoPadded?: boolean;
  /** Tile background. */
  tint: string;
  /** Whether text on the tint should be light. */
  onDark?: boolean;
  /** False while `link` isn't live yet; the product is then shown unlinked. */
  siteLive?: boolean;
  visual: ProductVisual;
  /** Present only for the lead products, which get a /work/[slug] page. */
  detail?: {
    overview: string;
    features: { title: string; description: string }[];
    stack: { label: string; items: string[] }[];
    gallery: Shot[];
  };
};

const phone = (src: string, alt: string): Shot => ({
  src,
  alt,
  width: 720,
  height: src.includes("/tumble/") ? 1565 : 1558,
});

export const products: Product[] = [
  {
    slug: "tumble",
    name: "Tumble",
    tagline: "A private film camera and Studio.",
    platforms: ["iOS", "Android"],
    link: "https://gettumbleapp.com",
    logo: "/product-logos/tumble.webp",
    tint: "#ece3d6",
    visual: {
      kind: "phones",
      shots: [
        phone(
          "/products/tumble/02-twenty-one-looks.webp",
          "Tumble's 21 film looks",
        ),
        phone(
          "/products/tumble/01-shoot-real-film.webp",
          "Shooting with a film look in Tumble",
        ),
        phone(
          "/products/tumble/03-fine-tune.webp",
          "Fine-tuning a photo in Tumble Studio",
        ),
      ],
    },
    detail: {
      overview:
        "Capture something new or import a favorite, preview one of 21 film looks live, then crop, rotate, and frame it as a postcard. Photos stay on the device. No feed, no cloud, no watermark.",
      features: [
        {
          title: "21 film looks",
          description: "Live film preview with adjustable intensity.",
        },
        {
          title: "Studio",
          description: "Crop, rotate, and four postcard frames.",
        },
        {
          title: "The Drawer",
          description: "Every saved photo, ready to share or reopen.",
        },
        {
          title: "Private by default",
          description: "No account needed. Pixels never leave the phone.",
        },
      ],
      stack: [
        { label: "iOS", items: ["SwiftUI", "XcodeGen"] },
        { label: "Android", items: ["Kotlin", "Jetpack Compose"] },
        { label: "Shared", items: ["Versioned film manifest", "RevenueCat"] },
      ],
      gallery: [
        phone(
          "/products/tumble/01-shoot-real-film.webp",
          "Shooting with a film look in Tumble",
        ),
        phone(
          "/products/tumble/02-twenty-one-looks.webp",
          "Tumble's 21 film looks",
        ),
        phone(
          "/products/tumble/03-fine-tune.webp",
          "Fine-tuning a photo in Tumble Studio",
        ),
      ],
    },
  },
  {
    slug: "splashy",
    name: "Splashy",
    tagline: "Sketch it. Diagram it.",
    platforms: ["macOS", "iPadOS"],
    link: "https://trysplashy.app",
    logo: "/product-logos/splashy.webp",
    tint: "#f1eaf4",
    visual: {
      kind: "window",
      shot: {
        src: "/products/splashy/sketch-app.webp",
        alt: "A flowchart sketched in Splashy for Mac",
        width: 1424,
        height: 750,
      },
    },
    detail: {
      overview:
        "A native whiteboard for flowcharts, architecture maps, and plans. Sketch freely with a pen or Apple Pencil, then snap it into clean shapes and connectors.",
      features: [
        {
          title: "Pen and highlighter",
          description: "Pressure-sensitive strokes, smoothed as you draw.",
        },
        {
          title: "Shapes and connectors",
          description: "Flowchart shapes that stay attached when moved.",
        },
        {
          title: "Layers",
          description: "Organize a board with layers and opacity.",
        },
        {
          title: "Export anywhere",
          description: "PNG, PDF, and SVG, on grid, lined, or dotted pages.",
        },
      ],
      stack: [
        { label: "App", items: ["Swift", "SwiftUI", "Canvas rendering"] },
        { label: "Platforms", items: ["macOS", "iPadOS + Apple Pencil"] },
      ],
      gallery: [
        {
          src: "/products/splashy/sketch-app.webp",
          alt: "Sketching over a flowchart in Splashy",
          width: 1424,
          height: 750,
        },
        {
          src: "/products/splashy/ipad.webp",
          alt: "Splashy for iPad",
          width: 900,
          height: 1200,
        },
        {
          src: "/products/splashy/connectors-app.webp",
          alt: "Shapes and connectors in Splashy",
          width: 1424,
          height: 750,
        },
      ],
    },
  },
  {
    slug: "cambium",
    name: "Cambium",
    tagline: "Identify it. Help it thrive.",
    platforms: ["iOS", "Android"],
    link: "https://www.getcambiumapp.com",
    logo: "/product-logos/cambium.webp",
    tint: "#e3eadf",
    visual: {
      kind: "phones",
      shots: [
        phone(
          "/products/cambium/02-catch-problems-early.webp",
          "Cambium catching a plant health problem",
        ),
        phone(
          "/products/cambium/01-meet-your-plant.webp",
          "Cambium identifying a Swiss cheese plant",
        ),
        phone(
          "/products/cambium/03-know-what-to-do.webp",
          "Cambium's care plan",
        ),
      ],
    },
    detail: {
      overview:
        "One photo gives you a likely match, a visible-health check, and a care plan. Cambium tracks recovery over time and keeps your Garden on the device, synced across iPhone and Android only if you sign in.",
      features: [
        {
          title: "Identify",
          description:
            "Name a plant from a single photo, with honest confidence.",
        },
        {
          title: "Diagnose",
          description: "Spot visible health problems early.",
        },
        {
          title: "Care plans",
          description: "Reminders and recovery tracking that fit the plant.",
        },
        {
          title: "Local-first Garden",
          description: "Export anytime; sync only when you choose.",
        },
      ],
      stack: [
        { label: "iOS", items: ["Swift", "SwiftUI", "SwiftData"] },
        { label: "Android", items: ["Kotlin", "Jetpack Compose", "Room"] },
        {
          label: "Services",
          items: ["Cloudflare Workers", "Firebase", "RevenueCat"],
        },
      ],
      gallery: [
        phone(
          "/products/cambium/01-meet-your-plant.webp",
          "Cambium identifying a Swiss cheese plant",
        ),
        phone(
          "/products/cambium/02-catch-problems-early.webp",
          "Cambium catching a plant health problem",
        ),
        phone(
          "/products/cambium/03-know-what-to-do.webp",
          "Cambium's care plan",
        ),
        phone(
          "/products/cambium/04-see-care-working.webp",
          "Tracking a plant's recovery in Cambium",
        ),
      ],
    },
  },
  {
    slug: "botttle",
    name: "Botttle",
    tagline: "A terminal workspace with room for agents.",
    platforms: ["macOS"],
    link: "https://botttle.dev",
    logo: "/product-logos/botttle.webp",
    tint: "#f2e6d9",
    visual: {
      kind: "window",
      native: true,
      shot: {
        src: "/products/botttle/workspace.webp",
        alt: "Botttle running two coding agents side by side",
        width: 1800,
        height: 934,
      },
    },
    detail: {
      overview:
        "A GPU-accelerated terminal for macOS, built around tabs, splits, and coding agents. Workspaces survive restarts, and a built-in browser pane lets an agent click and type while you watch.",
      features: [
        {
          title: "Tabs and panes",
          description: "Split to any depth; every tab keeps its own layout.",
        },
        {
          title: "Persistent sessions",
          description: "Shells and agents keep running when the window closes.",
        },
        {
          title: "A browser for agents",
          description: "Claude Code can drive a pane, and asks before it acts.",
        },
        {
          title: "GPU rendering",
          description: "The whole window drawn by GPUI, the engine behind Zed.",
        },
      ],
      stack: [
        { label: "Language", items: ["Rust"] },
        { label: "UI", items: ["GPUI"] },
        { label: "Platform", items: ["macOS", "WebKit", "MCP"] },
      ],
      gallery: [],
    },
  },
  {
    slug: "cairnly",
    name: "Cairnly",
    tagline: "The CRM that respects your data, taste, and time.",
    platforms: ["Web", "Self-hosted"],
    link: "https://cairnly.app",
    logo: "/product-logos/cairnly.svg",
    logoPadded: true,
    tint: "#e5ece6",
    visual: { kind: "mockup" },
    detail: {
      overview:
        "A self-hosted CRM built around the relationship timeline: contacts, deals, email, calendar, booking pages, forms, and automations in one workspace. Install it in one command.",
      features: [
        {
          title: "Relationship timelines",
          description: "Every note, email, and meeting on the person.",
        },
        {
          title: "Deals and reports",
          description: "Pipelines and opinionated reports, exportable.",
        },
        {
          title: "Booking and forms",
          description: "Public booking pages, lead forms, and webhooks.",
        },
        {
          title: "AI on your terms",
          description: "Local models, your own key, or off.",
        },
      ],
      stack: [
        {
          label: "App",
          items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        },
        { label: "Backend", items: ["tRPC", "Better Auth", "Drizzle ORM"] },
        { label: "Data", items: ["PostgreSQL", "pg-boss"] },
        { label: "Deploy", items: ["Docker Compose", "Caddy"] },
      ],
      gallery: [],
    },
  },
  {
    slug: "rezumate",
    name: "Rezumate",
    tagline: "Private resume optimization, on your iPhone.",
    platforms: ["iOS"],
    link: "https://www.rezumate.app",
    logo: "/product-logos/rezumate.webp",
    logoPadded: true,
    tint: "#ebebe7",
    visual: {
      kind: "phones",
      shots: [
        phone(
          "/products/rezumate/screen-2.webp",
          "Rezumate matching a resume to a job",
        ),
        phone(
          "/products/rezumate/screen-1.webp",
          "Rezumate rewriting resume bullets",
        ),
        phone(
          "/products/rezumate/screen-3.webp",
          "Rezumate exporting an ATS-safe PDF",
        ),
      ],
    },
    detail: {
      overview:
        "Upload a resume, paste a job description, and get an instant ATS match, stronger bullet points, and a clean PDF. Everything runs on the iPhone, so your career history never leaves it.",
      features: [
        {
          title: "ATS matching",
          description: "Keyword, structure, and formatting checks in seconds.",
        },
        {
          title: "Stronger bullets",
          description: "Rewrites grounded in what you actually did.",
        },
        {
          title: "ATS-safe export",
          description: "Single-column, selectable PDFs.",
        },
        {
          title: "100% on-device",
          description: "No account, no upload, no cloud.",
        },
      ],
      stack: [
        { label: "App", items: ["Swift", "SwiftUI", "PDFKit"] },
        { label: "Website", items: ["Next.js"] },
      ],
      gallery: [
        phone(
          "/products/rezumate/screen-1.webp",
          "Rezumate rewriting resume bullets",
        ),
        phone(
          "/products/rezumate/screen-2.webp",
          "Rezumate matching a resume to a job",
        ),
        phone(
          "/products/rezumate/screen-3.webp",
          "Rezumate exporting an ATS-safe PDF",
        ),
        phone(
          "/products/rezumate/screen-4.webp",
          "Rezumate's saved resume versions",
        ),
      ],
    },
  },

  // More from the studio
  {
    slug: "queriously",
    name: "Queriously",
    tagline: "A PDF reader for people who interrogate papers.",
    platforms: ["macOS"],
    link: "https://queriously.app",
    status: "Beta",
    logo: "/product-logos/queriously.webp",
    tint: "#f7e4e7",
    visual: { kind: "mockup" },
  },
  {
    slug: "steepr",
    name: "Steepr",
    tagline: "A calm tea timer.",
    platforms: ["iOS", "watchOS"],
    link: "https://steepr.launchdoor.studio",
    logo: "/product-logos/steepr.webp",
    tint: "#26432f",
    onDark: true,
    visual: {
      kind: "cover",
      shot: {
        src: "/products/steepr/hero.webp",
        alt: "A cup of tea in dappled light",
        width: 1400,
        height: 600,
      },
      overlay: {
        src: "/products/steepr/timer.webp",
        alt: "Steepr's brew timer",
        width: 540,
        height: 1057,
      },
    },
  },
  {
    slug: "lofikofi",
    name: "Lofikofi",
    tagline: "A cozy room to work in.",
    platforms: ["macOS"],
    link: "https://lofikofi.space",
    logo: "/product-logos/lofikofi.webp",
    tint: "#211b17",
    onDark: true,
    visual: {
      kind: "window",
      dark: true,
      shot: {
        src: "/products/lofikofi/app.webp",
        alt: "Lofikofi's ambient sound mixer",
        width: 600,
        height: 420,
      },
    },
  },
  {
    slug: "yard",
    name: "Yard",
    tagline: "Screenshots, without the clutter.",
    platforms: ["macOS"],
    link: "https://tryyard.app",
    logo: "/product-logos/yard.webp",
    tint: "#2d4a63",
    onDark: true,
    visual: {
      kind: "cover",
      shot: {
        src: "/products/yard/capture.webp",
        alt: "Annotating a screenshot in Yard",
        width: 1200,
        height: 750,
      },
    },
  },
  {
    slug: "tidy",
    name: "Tidy",
    tagline: "As minimal as pen and paper.",
    platforms: ["macOS", "Linux"],
    link: "https://tidy.maskedsyntax.com",
    logo: "/product-logos/tidy.webp",
    tint: "#e9e5df",
    visual: {
      kind: "cover",
      shot: {
        src: "/products/tidy/hero.webp",
        alt: "The Tidy app icon",
        width: 900,
        height: 900,
      },
    },
  },
  {
    slug: "cappyscout",
    name: "CappyScout",
    tagline: "Finds the conversations worth joining.",
    platforms: ["Web"],
    link: "https://cappyscout.app",
    siteLive: false,
    logo: "/product-logos/cappyscout.webp",
    tint: "#f7e7cf",
    visual: {
      kind: "art",
      shot: {
        src: "/products/cappyscout/mascot.webp",
        alt: "CappyScout's capybara mascot",
        width: 512,
        height: 512,
      },
    },
  },
  {
    slug: "rise-and-rattle",
    name: "Rise & Rattle",
    tagline: "Party games for one phone.",
    platforms: ["iOS"],
    link: "https://riseandrattle.maskedsyntax.com",
    logo: "/product-logos/rise-and-rattle.webp",
    logoPadded: true,
    tint: "#fdf0bf",
    visual: {
      kind: "art",
      shot: {
        src: "/product-logos/rise-and-rattle.webp",
        alt: "The Rise & Rattle logo",
        width: 320,
        height: 271,
      },
    },
  },
  {
    slug: "thelinks-page",
    name: "thelinks.page",
    tagline: "Link-in-bio and a URL toolkit. The next Trelay.",
    platforms: ["Web"],
    link: "https://thelinks.page",
    siteLive: false,
    status: "Coming soon",
    logo: "",
    tint: "#e8eefc",
    visual: { kind: "wordmark" },
  },
];

export const featuredProducts = products.filter((p) => p.detail);
export const moreProducts = products.filter((p) => !p.detail);

export const productsBySlug: Record<string, Product> = Object.fromEntries(
  products.map((p) => [p.slug, p]),
);
