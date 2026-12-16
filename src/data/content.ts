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
        note: "AI that generated and maintained developer documentation directly from a codebase. Built with a team of 8, ran founder-led sales (Primarily outbound with a 20% response rate, 3% close rate). Shut down in Aug 2026.",
      },
      {
        title: "",
        link: {
          label: "Founder University",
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
        after: ", Cohort 12",
        meta: "Mar 2025 - Jun 2025",
        note: "Jason Calacanis' accelerator program. Devscribe's first customers came from the accelerator.",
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
        note: "Cal Poly Center for Innovation & Entrepreneurship article on Devscribe",
      },
    ],
  },
  {
    title: "Tools",
    entries: [
      {
        title: "Claude, Cursor, Muse",
        meta: "How I build",
      },
      {
        title: "Next.js, TypeScript, Tailwind, Supabase, Vercel",
        meta: "What I build with",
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

export const contact = {
  title: "Contact",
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
