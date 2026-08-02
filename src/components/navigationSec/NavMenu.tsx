import { Button, useColorMode, Flex } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import ThemeToggle from "../shared/ThemeToggleBtn";

const NavMenu: React.FC<{ floatingToggle: boolean }> = ({ floatingToggle }) => {
  const { colorMode } = useColorMode();
  const router = useRouter();

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const navBtnProps = {
    width: "150px",
    fontSize: "15px",
    variant: "ghost" as const,
    color: colorMode === "dark" ? "#D5D5D5" : "black",
    _hover: { color: "#30F2F2" },
  };

  return (
    <Flex pl={20} align="center" gap={3}>
      <Button {...navBtnProps} onClick={() => scrollToSection("about")}>
        About
      </Button>

      <Button {...navBtnProps} onClick={() => scrollToSection("projects")}>
        Projects
      </Button>

      <Button {...navBtnProps} onClick={() => router.push("/blogs/")}>
        Featured Writings
      </Button>

      <Flex align="center" gap={2}>
        <Button {...navBtnProps} onClick={() => scrollToSection("contacts")}>
          Contact
        </Button>

        <ThemeToggle floating={floatingToggle} />
      </Flex>
    </Flex>
  );
};

export default NavMenu;
