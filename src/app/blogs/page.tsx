import type { Metadata } from "next";
import BlogsPageClient from "./BlogsPageClient";

export const metadata: Metadata = {
  title: "Blogs | Yihun Shekuri",
  description:
    "Articles by Yihun Shekuri on React, Go, CSS, and modern full-stack development.",
  alternates: {
    canonical: "https://yihun.netlify.app/blogs/",
  },
  openGraph: {
    title: "Blogs | Yihun Shekuri",
    description:
      "Articles by Yihun Shekuri on React, Go, CSS, and modern full-stack development.",
    url: "https://yihun.netlify.app/blogs/",
    type: "website",
  },
};

export default function BlogsPage() {
  return <BlogsPageClient />;
}
