import type { Metadata } from "next";
import "@fontsource/ruslan-display";
import { Providers } from "./providers";
import "./globals.css";

const siteUrl = "https://yihun.netlify.app";

export const metadata: Metadata = {
  title: "Yihun Shekuri - Full Stack Engineer | Portfolio",
  description:
    "Portfolio of Yihun Shekuri, Full Stack Engineer at Snapwre. Building full-stack solutions for financial services, startups, and private clients across web, mobile, and AI systems.",
  keywords: [
    "Yihun Shekuri",
    "Full Stack Engineer",
    "Snapwre",
    "Software Engineer",
    "React",
    "Node.js",
    "Go",
    "Python",
    "TypeScript",
    "Bank of Abyssinia",
    "Addis Ababa",
    "Ethiopia",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    title: "Yihun Shekuri - Full Stack Engineer",
    description:
      "Full Stack Engineer at Snapwre. Building web, mobile, and financial platforms in Addis Ababa.",
    url: `${siteUrl}/`,
    siteName: "Yihun Shekuri Portfolio",
    type: "website",
    locale: "en_US",
    images: [{ url: `${siteUrl}/og-image.jpg` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yihun Shekuri - Full Stack Engineer",
    description:
      "Full Stack Engineer at Snapwre. Building web, mobile, and financial platforms in Addis Ababa.",
    images: [`${siteUrl}/twitter-image.jpg`],
    site: "@hailemichael121",
  },
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yihun Shekuri",
  url: `${siteUrl}/`,
  sameAs: [
    "https://www.linkedin.com/in/hailemichael121",
    "https://github.com/hailemichael121",
    "https://t.me/Sholet1234",
  ],
  jobTitle: "Full Stack Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Snapwre",
    url: "http://snapwre.com/",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Addis Ababa Science and Technology University",
  },
  description:
    "Full Stack Engineer building web apps, mobile apps, and financial services platforms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var m=localStorage.getItem('chakra-ui-color-mode');if(m==='dark'||(!m&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
