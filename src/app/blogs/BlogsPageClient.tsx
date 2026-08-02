"use client";

import dynamic from "next/dynamic";
import { Box, Heading, Text, useColorMode } from "@chakra-ui/react";
import { blogPosts } from "@/components/blogsSec/blogsData";

function BlogsFallback() {
  const { colorMode } = useColorMode();
  const color = colorMode === "light" ? "#262626" : "#FFFFFF";

  return (
    <Box p={8} minH="100vh" color={color}>
      <Heading mb={4}>All Articles</Heading>
      {blogPosts.map((post) => (
        <Box key={post.id} mb={4}>
          <Heading size="md">{post.title}</Heading>
          <Text opacity={0.8}>{post.excerpt}</Text>
        </Box>
      ))}
    </Box>
  );
}

const Blogs = dynamic(() => import("@/views/Blogs"), {
  ssr: false,
  loading: () => <BlogsFallback />,
});

export default function BlogsPageClient() {
  return <Blogs />;
}
