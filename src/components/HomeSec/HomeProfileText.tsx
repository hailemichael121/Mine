import { Heading, Box, useColorMode, Text } from "@chakra-ui/react";

const NameHeading = ({ isDark }: { isDark: boolean }) => {
  return (
    <Heading
      as="h1"
      fontSize={{ base: "32px", md: "52px" }}
      fontWeight="bold"
      mb={2}
      position="relative"
      display="inline-block"
      transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      _after={{
        content: '""',
        position: "absolute",
        left: 0,
        bottom: "4px",
        width: { base: "100%", md: "0%" },
        height: "3px",
        bg: isDark ? "white" : "black",
        borderRadius: "2px",
        transition: "width 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
      _hover={{
        _after: { width: "100%" },
      }}
    >
      Yihun Shekuri
    </Heading>
  );
};

const IntroText = () => {
  return (
    <Text fontSize={{ base: "sm", md: "md" }} mt={6}>
      Full-stack developer from Addis Ababa. I create clean & efficient web &
      mobile apps.
    </Text>
  );
};

const HomeProfileText = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <Box
      width={{ base: "90%", md: "70%" }}
      mx="auto"
      fontFamily="monospace"
      color={isDark ? "white" : "black"}
      textAlign={{ base: "center", md: "left" }}
      pt={{ base: 10, md: "70px" }}
      position="relative"
    >
      <NameHeading isDark={isDark} />
      <IntroText />
    </Box>
  );
};

export default HomeProfileText;
