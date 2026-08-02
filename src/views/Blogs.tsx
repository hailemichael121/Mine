"use client";

import {
  Box,
  Heading,
  Text,
  SimpleGrid,
  useColorMode,
  Button,
  Icon,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import BlogCard from "../components/blogsSec/BlogCard";
import { blogPosts } from "../components/blogsSec/blogsData";

const Blogs = () => {
  const { colorMode } = useColorMode();
  const router = useRouter();

  const baseColor = colorMode === "light" ? "#262626" : "#FFFFFF";
  const pageBg = colorMode === "light" ? "#FFFFFF" : "#262626";

  return (
    <Box
      px={{ base: 4, md: 8, lg: 16 }}
      py={{ base: 8, md: 16 }}
      bg={pageBg}
      minH="100vh"
    >
      <Box maxW="1200px" mx="auto">
        <Button
          leftIcon={<Icon as={FaArrowLeft} />}
          variant="ghost"
          color={baseColor}
          mb={6}
          onClick={() => router.push("/")}
          _hover={{ bg: colorMode === "light" ? "gray.100" : "whiteAlpha.200" }}
          borderRadius="full"
          fontSize="sm"
        >
          Back to Home
        </Button>

        <Heading size="xl" color={baseColor} mb={2}>
          My Tech Writings
        </Heading>
        <Text color={baseColor} opacity={0.75} mb={10}>
          Thoughts, tutorials and case studies
        </Text>

        <Box
          border="1px solid"
          borderColor={baseColor}
          borderRadius="2xl"
          p={{ base: 4, md: 6 }}
          mb={10}
          boxShadow={`0 22px 40px -30px ${baseColor}`}
        >
          <Heading size="md" color={baseColor} mb={2}>
            All Articles
          </Heading>
          <Text color={baseColor} opacity={0.75}>
            Browse every post here, then open a card to read the full story.
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default Blogs;
