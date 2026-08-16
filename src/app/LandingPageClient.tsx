"use client";

import dynamic from "next/dynamic";
import { Box } from "@chakra-ui/react";

const LandingPage = dynamic(() => import("@/views/LandingPage"), {
  ssr: false,
  loading: () => <Box minH="100vh" bg="bg" />,
});

export default function LandingPageClient() {
  return <LandingPage />;
}
