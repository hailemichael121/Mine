import {
  Button,
  useColorMode,
  HStack,
  Text,
  keyframes,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { FaDownload, FaCheck } from "react-icons/fa";
import { generateResumePdf } from "../../utils/generateResumePdf";

// subtle glowing animation for hover
const glow = keyframes`
  0% { box-shadow: 0 0 8px rgba(245,197,66,0.4); }
  50% { box-shadow: 0 0 18px rgba(245,197,66,0.7); }
  100% { box-shadow: 0 0 8px rgba(245,197,66,0.4); }
`;

const HomeResumeBtn: React.FC = () => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadResume = () => {
    try {
      setIsGenerating(true);
      generateResumePdf();
      setTimeout(() => {
        setIsGenerating(false);
      }, 1500);
    } catch (error) {
      console.error("Failed to generate resume PDF:", error);
      setIsGenerating(false);
    }
  };

  return (
    <Button
      onClick={handleDownloadResume}
      isLoading={isGenerating}
      loadingText="Generating PDF..."
      width={{ base: "full", md: "auto" }}
      borderRadius={{ base: "60px", md: "30% 50px 10px" }}
      backgroundColor={isLight ? "primary" : "secondary"}
      color={!isLight ? "#FFFFFF" : "#0B0F1A"}
      border="1px solid #F5C542"
      fontWeight="semibold"
      fontSize={{ base: "md", md: "lg" }}
      position="relative"
      overflow="hidden"
      shadow="0px 5px 10px rgba(245, 197, 66, 0.6)"
      transition="all 0.3s ease"
      _hover={{
        background: isLight
          ? "linear-gradient(45deg, #F5C542, #FFD966)"
          : "linear-gradient(45deg, #FFD966, #E0B93F)",
        color: "#0B0F1A",
        transform: "translateY(-2px)",
        animation: `${glow} 1.5s infinite alternate`,
      }}
      _active={{
        transform: "translateY(0)",
        boxShadow: "0 0 10px rgba(245, 197, 66, 0.4)",
      }}
    >
      <HStack spacing={2}>
        {isGenerating ? (
          <FaCheck />
        ) : (
          <FaDownload
            style={{
              transition: "all 0.3s ease",
            }}
            className="icon-hover"
          />
        )}
        <Text>{isGenerating ? "Downloaded!" : "Download Resume"}</Text>
      </HStack>
      <style>{`
        .icon-hover:hover {
          transform: translateY(-2px) rotate(-10deg);
        }
      `}</style>
    </Button>
  );
};

export default HomeResumeBtn;
