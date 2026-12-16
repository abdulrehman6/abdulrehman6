export const profile = {
  name: "Abdul Rehman",
  initials: "AR",
  location: "Lahore",
  email: "rehman678@gmail.com",
  phone: "03334785050",
  phoneDisplay: "0333 4785050",
  phoneHref: "tel:+923334785050",
  github: "https://github.com/abdulrehman6",
  website: "https://abdulrehman.cc",
  avatar: "https://avatars.githubusercontent.com/u/32044325?v=4",
  joined: "2017-09-17T22:00:42Z",
  pages: "https://abdulrehman6.github.io/abdulrehman6/",
}

export const now = [
  {
    label: "Working on",
    title: "Backend systems and AI tools",
    body: "Laravel and PHP services, plus assistants that use a model for scoring, writing, or search.",
  },
  {
    label: "Also shipping",
    title: "WordPress, Shopify, and Next.js",
    body: "Sites and shops, and a TypeScript personal site that is already live.",
  },
  {
    label: "Ask me about",
    title: "A backend that has to run on ordinary hosting",
    body: "Queues, mail, and a database, without assuming a separate worker machine.",
  },
]

export const skillGroups = [
  {
    label: "On the GitHub profile",
    items: [
      "AI / ML",
      "Laravel",
      "PHP",
      "WordPress",
      "Shopify",
      "Backend",
    ],
  },
  {
    label: "In public repositories",
    items: ["TypeScript", "Next.js", "Python", "MySQL"],
  },
]

export type FeaturedLink = {
  label: string
  href: string
}

export type FeaturedProject = {
  eyebrow: string
  title: string
  summary: string
  stack: string[]
  links: FeaturedLink[]
}

export const featured: FeaturedProject[] = [
  {
    eyebrow: "Laravel",
    title: "JobPilot",
    summary:
      "Finds matching jobs, scores them with a model, and emails a draft cover letter. It sends an application only after you approve. Dry-run stays on until you turn it off.",
    stack: ["Laravel", "PHP", "MySQL"],
    links: [
      {
        label: "Source",
        href: "https://github.com/abdulrehman6/job-find-and-apply-agent",
      },
    ],
  },
  {
    eyebrow: "Next.js",
    title: "Simmer",
    summary:
      "A recipe sharing platform. People search by ingredient or category and publish recipes with the steps.",
    stack: ["Next.js", "React", "TypeScript"],
    links: [
      {
        label: "Source",
        href: "https://github.com/abdulrehman6/simmer-recipe-sharing-platform",
      },
    ],
  },
  {
    eyebrow: "Site",
    title: "Personal website",
    summary:
      "The live site for this practice: introduction, skills, project cards, and a note form.",
    stack: ["TypeScript", "Next.js"],
    links: [
      {
        label: "Live",
        href: "https://my-personal-website-delta-seven.vercel.app",
      },
      { label: "abdulrehman.cc", href: "https://abdulrehman.cc" },
    ],
  },
  {
    eyebrow: "Python",
    title: "Kite ride assistant",
    summary: "A Python project titled Kite-ride-AI-assistant.",
    stack: ["Python"],
    links: [
      {
        label: "Source",
        href: "https://github.com/abdulrehman6/Kite-ride-assistant",
      },
    ],
  },
  {
    eyebrow: "Integration",
    title: "Tookan deliveries",
    summary: "A PHP integration for Tookan delivery management.",
    stack: ["PHP"],
    links: [
      {
        label: "Source",
        href: "https://github.com/abdulrehman6/Tookan-integration",
      },
    ],
  },
]

export const languageColors: Record<string, string> = {
  JavaScript: "#c48a12",
  TypeScript: "#2f6fbb",
  HTML: "#c2410c",
  CSS: "#1d4ed8",
  PHP: "#7377ad",
  Python: "#2f6f4f",
  "Jupyter Notebook": "#c45c12",
}
