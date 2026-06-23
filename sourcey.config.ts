export default {
  name: "Zod Docs",
  repo: "https://github.com/colinhacks/zod",
  editBranch: "main",
  editBasePath: "docs",
  theme: {
    preset: "default",
    colors: {
      primary: "#3b82f6",
      light: "#60a5fa",
      dark: "#1d4ed8",
    },
    fonts: {
      sans: "Inter",
      mono: "JetBrains Mono",
    },
  },
  navbar: {
    links: [
      { type: "github", href: "https://github.com/colinhacks/zod" },
      { type: "npm", href: "https://www.npmjs.com/package/zod" },
    ],
  },
  footer: {
    links: [
      { type: "github", href: "https://github.com/colinhacks/zod" },
    ],
  },
  search: {
    featured: ["introduction", "basic-usage", "strings", "objects", "parsing"],
  },
  navigation: {
    tabs: [
      {
        tab: "Documentation",
        slug: "",
        groups: [
          {
            group: "Getting Started",
            pages: ["introduction", "why-zod", "basic-usage"],
          },
          {
            group: "Primitives",
            pages: ["strings", "numbers", "booleans", "dates", "enums"],
          },
          {
            group: "Complex Types",
            pages: ["objects", "arrays", "tuples", "unions", "records", "optionals"],
          },
          {
            group: "Validation & Transform",
            pages: ["refinements", "transformations", "pipelines", "effects"],
          },
          {
            group: "Runtime",
            pages: ["parsing", "type-inference", "error-handling"],
          },
        ],
      },
    ],
  },
};
