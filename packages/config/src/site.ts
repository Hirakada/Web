export const SITE = {
  name: "Hirakada",

  shortName: "Hirakada",

  owner:
    "Hizkya Raka Priananda",


  url:
    process.env.NEXT_PUBLIC_WEB_URL ??
    "https://hirakada.vercel.app",


  description:
    "Portfolio of Hizkya Raka Priananda, focused on digital marketing, creative content, UI/UX design, and frontend web development.",


  locale:
    "en_US",


  keywords: [
    "Hizkya Raka Priananda",
    "Hirakada",
    "Digital Marketing",
    "Creative Content",
    "UI UX Design",
    "Frontend Developer",
    "Frontend Development",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Digital Marketing Portfolio",
    "Creative Content Portfolio",
  ],


  theme: {
    color:
      "#101010",

    background:
      "#101010",
  },


  author: {
    name:
      "Hizkya Raka Priananda",

    url:
      process.env.NEXT_PUBLIC_WEB_URL ??
      "https://hirakada.vercel.app",
  },


  social: {
    github:
      "",

    linkedin:
      "",

    x:
      "",
  },


  images: {
    og:
      "/og-image.png",

    twitter:
      "/og-image.png",

    favicon:
      "/icon.svg",

    apple:
      "/apple-icon.png",
  },


} as const;