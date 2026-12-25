// sidey.config.ts

export const sideyConfig = {
  /**
   * Global SEO and Site Identity
   * -------------------------------------------------------------------------
   * These values populate your HTML meta tags, RSS feed definitions,
   * and structural header components across the template.
   */
  site: {
    // The main title displayed in browser tabs and search engine results
    title: "Mehmet Korkut",

    // A short fallback summary of your site used for SEO and social share cards
    description:
      "Data analyst in Nicosia working with marketing, user behavior and survey data. Projects, writing, and a triathlon training dashboard.",

    // The production domain where your site is deployed (no trailing slash)
    url: "https://korkutmehmet.github.io",

    // Your name, utilized in copyright strings and author meta tags
    author: "Mehmet Korkut",

    // The primary language attribute for HTML accessibility engines (e.g., "en", "id")
    locale: "en",
  },

  /**
   * Primary Sidebar Navigation
   * -------------------------------------------------------------------------
   * Controls the links rendered inside your fixed navigation panel.
   * You can add, reorder, or remove objects here to update your site's structure.
   */
  navigation: [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: "Projects", href: "/projects" },
    { label: "Résumé", href: "/resume" },
  ],

  /** Contact links, shown on the home page and the résumé. */
  socials: [
    {
      label: "Email",
      text: "korkuttmehmet@outlook.com",
      href: "mailto:korkuttmehmet@outlook.com",
    },
    {
      label: "GitHub",
      text: "korkutmehmet",
      href: "https://github.com/korkutmehmet",
    },
    {
      label: "LinkedIn",
      text: "mehmet-korkut",
      href: "https://linkedin.com/in/mehmet-korkut",
    },
  ],
}

export type SideyConfigType = typeof sideyConfig
