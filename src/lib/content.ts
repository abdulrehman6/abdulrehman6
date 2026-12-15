export const profile = {
  name: "Sajid Ahmed",
  login: "sajid-ahmed2816",
  location: "Karachi",
  email: "sajid.ahmed2816@gmail.com",
  github: "https://github.com/sajid-ahmed2816",
  linkedin: "https://www.linkedin.com/in/sajid-ahmed-9b5089279",
  discord: "https://discord.com/users/sajidd_dev",
  discordHandle: "sajidd_dev",
  portfolio: "https://sajid-mern-dev.vercel.app/",
  avatar: "https://avatars.githubusercontent.com/u/115569681?v=4",
  joined: "2022-10-11T14:58:23Z",
}

export const now = [
  {
    label: "Working on",
    title: "MERN stack development",
    body: "React for the interface, Node and Express for the API, and MongoDB when the records are documents.",
  },
  {
    label: "Learning",
    title: "Artificial intelligence and machine learning",
    body: "The newest public notebook explores the Iris measurements and classifies the three species with logistic regression.",
  },
  {
    label: "Ask me about",
    title: "MERN stack development",
    body: "How a screen, an API, and a database share one product, and where the work usually splits.",
  },
]

export const skillGroups = [
  {
    label: "On the GitHub profile",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Redux",
      "React Native",
      "Bootstrap",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Firebase",
      "Git",
      "Postman",
    ],
  },
  {
    label: "In newer repositories",
    items: ["TypeScript", "PostgreSQL", "Python", "Pandas", "scikit-learn"],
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
    eyebrow: "Backend",
    title: "Payment webhooks that survive a retry",
    summary:
      "A Node, Express, and PostgreSQL receiver. It checks HMAC-SHA256 signatures, rejects timestamps older than five minutes, and writes payment updates inside a transaction with a row lock so a repeated event cannot apply twice.",
    stack: ["Node.js", "Express", "PostgreSQL"],
    links: [
      {
        label: "Source",
        href: "https://github.com/sajid-ahmed2816/webhook",
      },
    ],
  },
  {
    eyebrow: "MERN",
    title: "A desk for clients and their projects",
    summary:
      "Signed-in users create, search, filter, and edit clients and the projects attached to them. Uploaded files go to Cloudinary. MongoDB keeps the metadata.",
    stack: ["React", "Node.js", "MongoDB", "Cloudinary"],
    links: [
      {
        label: "Live",
        href: "https://client-management-dashboard-obim.vercel.app",
      },
      {
        label: "Source",
        href: "https://github.com/sajid-ahmed2816/client-management-dashboard",
      },
    ],
  },
  {
    eyebrow: "Product",
    title: "Workspaces for tasks",
    summary:
      "Members switch workspaces and use projects, tasks, a calendar, chat, and notifications. The API covers invitations, attachments, and mail for verification and password changes.",
    stack: ["React", "Vite", "Express", "MongoDB"],
    links: [
      {
        label: "Front end",
        href: "https://github.com/sajid-ahmed2816/task_management_frontend",
      },
      {
        label: "API",
        href: "https://github.com/sajid-ahmed2816/task_management_backend",
      },
    ],
  },
  {
    eyebrow: "Interface",
    title: "WeatherBoard",
    summary:
      "Search a city, read the current conditions, scan a five-day forecast, and keep up to five places pinned. Built with React, TypeScript, and Vite.",
    stack: ["React", "TypeScript", "Vite"],
    links: [
      { label: "Live", href: "https://weatherboard-black.vercel.app" },
      {
        label: "Source",
        href: "https://github.com/sajid-ahmed2816/weather_board",
      },
    ],
  },
  {
    eyebrow: "Machine learning",
    title: "Iris, from charts to a classifier",
    summary:
      "One hundred and fifty flower samples, four measurements, no missing values. The notebook charts the patterns, then uses logistic regression to predict setosa, versicolor, or virginica.",
    stack: ["Python", "Pandas", "scikit-learn"],
    links: [
      {
        label: "Notebook",
        href: "https://github.com/sajid-ahmed2816/iris-eda-logistic-regression",
      },
    ],
  },
  {
    eyebrow: "Landing page",
    title: "Morroway Travel Co.",
    summary:
      "A travel-agency page with an animated hero and four services: visa assistance, flight tickets, hotel booking, and car rental.",
    stack: ["TypeScript", "React"],
    links: [
      {
        label: "Live",
        href: "https://travel-project-assessment.vercel.app",
      },
      {
        label: "Source",
        href: "https://github.com/sajid-ahmed2816/travel-project-assessment",
      },
    ],
  },
]

export const languageColors: Record<string, string> = {
  JavaScript: "#c48a12",
  TypeScript: "#2f6fbb",
  HTML: "#c2410c",
  CSS: "#1d4ed8",
  "Jupyter Notebook": "#c45c12",
  Astro: "#7c3aed",
  Python: "#2f6f4f",
}
