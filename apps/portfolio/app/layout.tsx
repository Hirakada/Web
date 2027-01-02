import "@hirakada/ui/styles/global.css";

import type {
  Metadata,
  Viewport,
} from "next";
import Script from "next/script";


import {
  bodyFont,
  defaultMetadata,
  headingFont,
} from "@hirakada/config";
import { RefreshOnFocus } from "@hirakada/ui";
import { FirebaseInitializer } from "@hirakada/firebase";


import AppHeader from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";


export const metadata: Metadata = {
  ...defaultMetadata,

  title: {
    default:
      "Portfolio | Hizkya Raka Priananda",

    template:
      "%s | Portfolio | Hirakada",
  },


  description:
    "Explore digital marketing, creative content, UI/UX design, and frontend web development projects by Hizkya Raka Priananda.",


  keywords: [
    "Hizkya Raka Priananda Portfolio",
    "Digital Marketing",
    "Creative Content",
    "UI UX Design",
    "Frontend Development",
    "Web Development",
  ],


  alternates: {
    canonical: "/",
  },


  openGraph: {
    ...defaultMetadata.openGraph,

    title:
      "Portfolio | Hizkya Raka Priananda",

    description:
      "A collection of digital marketing, creative content, UI/UX design, and frontend web development projects by Hizkya Raka Priananda.",

    url:
      "/",
  },


  twitter: {
    ...defaultMetadata.twitter,

    title:
      "Portfolio | Hizkya Raka Priananda",

    description:
      "Explore digital marketing, creative content, UI/UX design, and frontend web development.",
  },
};


export const viewport: Viewport = {
  width: "device-width",

  initialScale: 1,

  colorScheme: "dark",

  themeColor: "#101010",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      className={`
        dark
        ${headingFont.variable}
        ${bodyFont.variable}
      `}
    >

      <body>
        <FirebaseInitializer />
        <RefreshOnFocus />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8870847030549850"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-S8MLFTKJQ3');
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-S8MLFTKJQ3"
          strategy="afterInteractive"
        />

        <AppHeader />

        <main>
          {children}
        </main>

        <AppFooter/>
      </body>

    </html>
  );
}