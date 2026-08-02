import { IoHome } from "react-icons/io5";
import { SiAboutdotme } from "react-icons/si";
import { BiSolidUserDetail } from "react-icons/bi";
import { MdConnectWithoutContact } from "react-icons/md";
import { FaBriefcase, FaUserClock } from "react-icons/fa";

export const menuItems = [
  { id: "home", label: "Home", icon: IoHome },
  { id: "about", label: "About", icon: SiAboutdotme },
  { id: "experience", label: "Experience", icon: FaUserClock },
  { id: "resume", label: "Resume", icon: BiSolidUserDetail },
  { id: "projects", label: "Projects", icon: FaBriefcase },
  { id: "contacts", label: "Contact", icon: MdConnectWithoutContact },
];
