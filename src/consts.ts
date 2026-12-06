import type { Site, Page, Links, Socials } from "@types"

// Global
export const SITE: Site = {
  TITLE: "Mehmet Korkut",
  DESCRIPTION:
    "Data analyst in Nicosia working with marketing, user behavior and survey data. Projects, writing, and a triathlon training dashboard.",
  AUTHOR: "Mehmet Korkut",
}

// Résumé Page
export const WORK: Page = {
  TITLE: "Résumé",
  DESCRIPTION:
    "Data analyst with 4+ years across marketing, user behavior and survey data.",
}

// Blog Page
export const BLOG: Page = {
  TITLE: "Blog",
  DESCRIPTION:
    "I write about almost everything: a book review, an experience, or a technical project.",
}

// Projects Page
export const PROJECTS: Page = {
  TITLE: "Projects",
  DESCRIPTION: "Personal data projects: what they do and how I built them.",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "Search",
  DESCRIPTION: "Search all posts and projects by keyword.",
}

// Multisport dashboard
export const MULTISPORT: Page = {
  TITLE: "Multisport Analytics",
  DESCRIPTION:
    "A decade of swim, bike and run training data from Strava, filterable and rendered in D3.",
}

// Links
export const LINKS: Links = [
  { TEXT: "Home", HREF: "/" },
  { TEXT: "Blog", HREF: "/blog" },
  { TEXT: "Projects", HREF: "/projects" },
  { TEXT: "Résumé", HREF: "/resume" },
]

// Socials
export const SOCIALS: Socials = [
  {
    NAME: "Email",
    ICON: "email",
    TEXT: "korkuttmehmet@outlook.com",
    HREF: "mailto:korkuttmehmet@outlook.com",
  },
  {
    NAME: "Github",
    ICON: "github",
    TEXT: "korkutmehmet",
    HREF: "https://github.com/korkutmehmet",
  },
  {
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "mehmet-korkut",
    HREF: "https://linkedin.com/in/mehmet-korkut",
  },
]
