"use client";

import dynamic from "next/dynamic";

const LandingPage = dynamic(() => import("@/views/LandingPage"), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-white dark:bg-[#222222]" />,
});

export default function LandingPageClient() {
  return <LandingPage />;
}
