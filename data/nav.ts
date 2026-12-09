export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  label: string;
  href?: string;
  items?: NavItem[];
};

export const primaryNav: NavGroup[] = [
  {
    label: "Services",
    href: "/services",
    items: [
      {
        label: "Web Development",
        href: "/services/web-development",
        description: "Dashboards, portals, SaaS, internal tools.",
      },
      {
        label: "Mobile Apps",
        href: "/services/mobile-apps",
        description: "iOS and Android apps built for growth.",
      },
      {
        label: "AI Systems",
        href: "/services/ai-systems",
        description: "Copilots, automations, and ML-powered features.",
      },
      {
        label: "MVP Launches",
        href: "/services/mvp-launches",
        description: "Validate fast without compromising quality.",
      },
      {
        label: "Dedicated Build Partner",
        href: "/services/dedicated-build-partner",
        description: "A long-term execution team for your roadmap.",
      },
    ],
  },
  {
    label: "Products",
    href: "/work",
    items: [
      {
        label: "Tumble",
        href: "/work/tumble",
        description: "A private film camera.",
      },
      {
        label: "Splashy",
        href: "/work/splashy",
        description: "A whiteboard for Mac and iPad.",
      },
      {
        label: "Cambium",
        href: "/work/cambium",
        description: "Plant ID and care.",
      },
      {
        label: "Botttle",
        href: "/work/botttle",
        description: "A terminal workspace for agents.",
      },
      {
        label: "Cairnly",
        href: "/work/cairnly",
        description: "Self-hosted relationship CRM.",
      },
      {
        label: "Rezumate",
        href: "/work/rezumate",
        description: "Private resume optimizer.",
      },
      {
        label: "All products",
        href: "/work",
        description: "Everything made at Launchdoor.",
      },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Web Development", href: "/services/web-development" },
    { label: "Mobile Apps", href: "/services/mobile-apps" },
    { label: "AI Systems", href: "/services/ai-systems" },
    { label: "MVP Launches", href: "/services/mvp-launches" },
    { label: "Dedicated Build Partner", href: "/services/dedicated-build-partner" },
  ],
  Products: [
    { label: "Tumble", href: "/work/tumble" },
    { label: "Splashy", href: "/work/splashy" },
    { label: "Cambium", href: "/work/cambium" },
    { label: "Botttle", href: "/work/botttle" },
    { label: "Cairnly", href: "/work/cairnly" },
    { label: "Rezumate", href: "/work/rezumate" },
    { label: "All products", href: "/work" },
  ],
} as const;
