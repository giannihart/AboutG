/**
 * Site copy and links. Edit this file to change the page.
 */

export type HoverImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  side?: "left" | "right";
};

export type TextLink = {
  label: string;
  href: string;
  todo?: string;
  external?: boolean;
  hoverImage?: HoverImage;
};

export type Entry = {
  title: string;
  link?: TextLink;
  after?: string;
  meta?: string;
  note?: string;
  hoverImage?: HoverImage;
  pastWork?: boolean;
};

export type Category = {
  title: string;
  entries: Entry[];
};

export const header = {
  name: "Gianni Hart",
  location: "New York City, NY",
} as const;

export const categories: Category[] = [
  {
    title: "School",
    entries: [
      {
        title: "California Polytechnic State University, San Luis Obispo",
        meta: "Class of 2025",
        note: "B.S. in Business Administration, Minor in Entrepreneurship",
        hoverImage: {
          src: "/cal-poly-mustangs.png",
          alt: "Cal Poly Mustangs logo",
          width: 246,
          height: 240,
        },
      },
    ],
  },
  {
    title: "Work",
    entries: [
      {
        title: "Co-founder & CEO, ",
        link: {
          label: "Devscribe AI",
          href: "https://www.devscribeai.com/",
          external: true,
          hoverImage: {
            src: "/devscribe-icon.png",
            alt: "Devscribe AI logo",
            width: 791,
            height: 980,
            side: "left",
          },
        },
        meta: "Mar 2025 - Aug 2026",
        note: "AI that generated and maintained developer documentation directly from a codebase. Built with a team of 8, ran founder-led sales/GTM & product UI/UX design. Primarily outbound sales with a 20% response rate and 3% close rate. Shut down in Aug 2026. ",
      },
      {
        title: "Founder-in-Residence, ",
        link: {
          label: "Founder University Cohort 12",
          href: "https://founder.university/",
          external: true,
          hoverImage: {
            src: "/founder-university-badge.jpg",
            alt: "Founder University Launch Fest 2026 badge",
            width: 768,
            height: 1024,
            side: "left",
          },
        },
        meta: "Mar 2025 - Jun 2025",
        note: "Jason Calacanis' accelerator program. Devscribe's first customers came from the accelerator.",
      },
      {
        title: "Founder-in-Residence, Cal Poly Center for Innovation",
        meta: "Jun 2025 - Aug 2025",
        note: "Selected for Cal Poly's summer startup accelerator. Secured $10,000 in grant funding to finance early operations.",
        pastWork: true,
      },
      {
        title: "Business Strategy Analyst, CJ Affiliate",
        meta: "Jul 2024 - Oct 2024",
        note: "Onboarded 2,000+ publishers and partners through high-volume outreach. First intern in 20+ years selected to support the launch of a new Amazon Sellers Program.",
        hoverImage: {
          src: "/cj-logo.png",
          alt: "CJ Affiliate logo",
          width: 801,
          height: 801,
        },
        pastWork: true,
      },
    ],
  },
  {
    title: "Projects",
    entries: [
      {
        title: "Building, ",
        link: {
          label: "REALORA",
          href: "https://realora.homes",
          external: true,
          hoverImage: {
            src: "/realora-logo.png",
            alt: "REALORA logo",
            width: 470,
            height: 91,
            side: "right",
          },
        },
        meta: " Oct 2026 - When I have free time",
        note: "AI-native real estate brokerage. One platform representing both sides of a home sale, with AI Agents automating the entireworkflow from listing and closing, for 1% instead of 5-6%.",
      },
    ],
  },
  {
    title: "Features",
    entries: [
      {
        title: "",
        link: {
          label: "The startup making API documentation painless for developers",
          href: "https://cie.calpoly.edu/the-startup-making-api-documentation-painless-for-developers/",
          external: true,
        },
        meta: "Aug 2025",
        note: "Cal Poly Center for Innovation & Entrepreneurship article on Devscribe.",
      },
    ],
  },
  {
    title: "Skills",
    entries: [
      {
        title: "AI and agents",
        meta: "Claude, Claude Code, Cursor, Muse, agent design, prompt engineering, evals and measured acceptance, document extraction, structured outputs, human-in-the-loop systems.",
      },
      {
        title: "Product engineering",
        meta: "Next.js, React, TypeScript, Tailwind, Framer Motion, design systems, portals and dashboards, state machines, native e-signing flows.",
      },
      {
        title: "Backend and data",
        meta: "Supabase, Postgres, row-level security, database schema design, migrations, REST APIs, webhooks, event logs and audit trails.",
      },
      {
        title: "Infrastructure and deployment",
        meta: "Vercel, build proofs, environment and secrets management, Stripe Connect, Persona identity verification, Resend, Bird SMS.",
      },
      {
        title: "Go to market",
        meta: "Founder-led sales, LinkedIn outbound, cold calling and email, pipeline generation, pricing and packaging, customer discovery, investor materials.",
      },
    ],
  },
];

export const funFacts = {
  title: "Fun Facts",
  entries: [
    {
      title:
        "Grew up on California's Central Coast in a small town called Nipomo.",
    },
    {
      title:
        "I started Devscribe in college while working 40 hours a week as a server to pay for school and fund the company.",
    },
  ],
} as const;

export const interests = {
  title: "Interests",
  entries: [
    { title: "Golf  ⛳️  (Favorite course: Poppy Hills Golf Course)" },
    { title: "Formula 1  🏎️  (Forza Ferrari)" },
    { title: "Pickup basketball  🏀  (West Side Highway Courts in NYC)" },
    { title: "Cooking Italian cuisine  👨🏽‍🍳  (I will never follow a recipe)" },
  ],
} as const;

export const backToTop = {
  label: "Back to top",
} as const;

export const pastWorkToggle = {
  collapsed: "View past work",
  expanded: "Hide past work",
} as const;

export const contact = {
  links: [
    {
      label: "Email",
      href: "mailto:giannimhart@gmail.com",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/giannihart/",
      external: true,
    },
    {
      label: "GitHub",
      href: "https://github.com/giannihart",
      external: true,
    },
  ] satisfies TextLink[],
} as const;
