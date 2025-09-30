export type SiteConfig = {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter: string;
    github: string;
    linkedin: string;
  };
  keywords: string[];
  authors: {
    name: string;
    url: string;
  }[];
  creator: string;
};

export const siteConfig: SiteConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME || "Workify",
  description: `${process.env.NEXT_PUBLIC_APP_NAME || "Workify"} is a modern job board connecting job seekers and employers with powerful search, filtering, resume management, and application tracking.`,
  url: process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000",
  ogImage: "/og-image.png",

  links: {
    twitter: "",
    github: "",
    linkedin: "",
  },
  keywords: [
    "jobs",
    "job board",
    "careers",
    "hiring",
    "recruitment",
    "apply for jobs",
    "resume",
    "CV",
    "employers",
    "companies",
    "remote jobs",
    "full-time",
    "part-time",
    "contract",
  ],
  authors: [
    {
      name: "Workify",
      url: "",
    },
  ],
  creator: "Workify Team",
};
