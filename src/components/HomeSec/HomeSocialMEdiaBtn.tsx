import { useColorMode, useBreakpointValue } from "@chakra-ui/react";
import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
  FaTelegram,
} from "react-icons/fa6";

const MotionButton = motion.button;

const socials = [
  {
    icon: FaGithub,
    url: "https://github.com/Hailemichael121",
    label: "GitHub",
  },
  {
    icon: FaInstagram,
    url: "https://instagram.com/haile_michael_121",
    label: "Instagram",
  },
  {
    icon: FaLinkedin,
    url: "https://linkedin.com/in/hailemichael121/",
    label: "LinkedIn",
  },
  { icon: FaTelegram, url: "https://t.me/Sholet1234", label: "Telegram" },
  {
    icon: FaXTwitter,
    url: "https://www.x.com/hailemichael121",
    label: "X",
  },
];

const HomeSocialMediaBtn: React.FC = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const btnSize = useBreakpointValue({ base: 38, md: 44 }) || 38;
  const iconSize = useBreakpointValue({ base: 16, md: 20 }) || 16;
  const fontSize = useBreakpointValue({ base: "11px", md: "13px" }) || "11px";
  const gap = useBreakpointValue({ base: 8, md: 10 }) || 8;

  const baseColor = isDark ? "#FFFFFF" : "#262626";
  const invertColor = isDark ? "#262626" : "#FFFFFF";

  if (!mounted) return null;

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "nowrap",
        gap: `${gap}px`,
        marginTop: "20px",
        marginBottom: "10px",
        overflow: "visible",
      }}
    >
      {socials.map((social, index) => {
        const isHovered = hovered === social.label;

        return (
          <div
            key={social.label}
            style={{
              position: "relative",
              width: btnSize,
              height: btnSize,
              flexShrink: 0,
              zIndex: isHovered ? 20 : socials.length - index,
            }}
          >
            <MotionButton
              type="button"
              aria-label={social.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.35 }}
              onMouseEnter={() => setHovered(social.label)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(social.label)}
              onBlur={() => setHovered(null)}
              onClick={() => window.open(social.url, "_blank")}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                height: btnSize,
                width: isHovered ? "auto" : btnSize,
                minWidth: btnSize,
                paddingLeft: 0,
                paddingRight: isHovered ? 14 : 0,
                borderRadius: 999,
                border: `1.2px solid ${baseColor}`,
                backgroundColor: isHovered ? baseColor : "transparent",
                color: isHovered ? invertColor : baseColor,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "flex-start",
                cursor: "pointer",
                overflow: "hidden",
                whiteSpace: "nowrap",
                transition:
                  "background-color 0.25s ease, color 0.25s ease, padding 0.25s ease, box-shadow 0.25s ease",
                boxShadow: isHovered
                  ? `0 10px 24px -16px ${baseColor}`
                  : "none",
              }}
            >
              <span
                style={{
                  width: btnSize,
                  height: btnSize,
                  flexShrink: 0,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {React.createElement(social.icon, { size: iconSize })}
              </span>

              <span
                style={{
                  display: "inline-block",
                  maxWidth: isHovered ? 96 : 0,
                  opacity: isHovered ? 1 : 0,
                  overflow: "hidden",
                  fontSize,
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  paddingRight: isHovered ? 2 : 0,
                  transition:
                    "max-width 0.28s ease, opacity 0.2s ease, padding 0.28s ease",
                }}
              >
                {social.label}
              </span>
            </MotionButton>
          </div>
        );
      })}
    </div>
  );
};

export default HomeSocialMediaBtn;
