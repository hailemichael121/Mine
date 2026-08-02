import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/components/blogsSec/blogsData";
import BlogDetailClient from "./BlogDetailClient";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Blog not found | Yihun Shekuri",
    };
  }

  const siteUrl = "https://yihun.netlify.app";
  const imageUrl = post.image.startsWith("http")
    ? post.image
    : `${siteUrl}${post.image}`;

  return {
    title: `${post.title} | Yihun Shekuri`,
    description: post.excerpt,
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}/`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${siteUrl}/blog/${post.slug}/`,
      type: "article",
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogDetailClient slug={slug} />;
}
