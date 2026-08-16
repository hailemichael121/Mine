import { jsPDF } from "jspdf";

export interface ResumeData {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  portfolio: string;
  github: string;
  linkedin: string;
  profile: string;
  skills: { category: string; items: string }[];
  experience: {
    role: string;
    company: string;
    period: string;
    location: string;
    bullets: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    period: string;
    location: string;
    details: string;
  }[];
  languages: { name: string; level: string }[];
}

export const defaultResumeData: ResumeData = {
  name: "YIHUN SHEKURI",
  title: "Full-Stack Developer",
  location: "Addis Ababa, Ethiopia",
  phone: "+251 937 734 685",
  email: "yihunaashe@gmail.com",
  portfolio: "https://yihun.netlify.app",
  github: "https://github.com/hailemichael121",
  linkedin: "https://linkedin.com/in/yihunshekuri",
  profile:
    "Full-stack developer with relevant experience building backend systems, APIs, and dashboards for real operations including banking infrastructure and an inventory system used daily by non-technical staff. Comfortable owning a feature end to end: database design, backend logic, and the interface that field or agent-level users actually touch.",
  skills: [
    {
      category: "Backend",
      items: "Node.js/Express, Spring Boot, Django, Python, Java, REST APIs, JWT Auth",
    },
    {
      category: "Frontend",
      items: "React, Next.js, TypeScript, TailwindCSS, Flutter",
    },
    {
      category: "Data & Databases",
      items: "MongoDB, SQL-based RDBMS, database design & queries",
    },
    {
      category: "Tools",
      items: "Git, GitHub, Docker, Postman",
    },
    {
      category: "Other",
      items: "Working with non-technical users, basic ML/NLP exposure",
    },
  ],
  experience: [
    {
      role: "Full Stack Engineer",
      company: "Snapwre",
      period: "April 2026 – Present",
      location: "Addis Ababa, Ethiopia",
      bullets: [
        "Build and maintain full-stack product features spanning frontend interfaces and backend services.",
      ],
    },
    {
      role: "IT Trainee",
      company: "Bank of Abyssinia",
      period: "July 2025 – July 2026",
      location: "Addis Ababa, Ethiopia",
      bullets: [
        "Supported internal systems and infrastructure used by staff and external customers in daily operations.",
        "Helped non-technical employees adopt and troubleshoot operational software — direct experience bridging technical systems and field-level users.",
      ],
    },
    {
      role: "Full-Stack Developer",
      company: "Inventory & Sales Management System (Freelance)",
      period: "Jan 2025 – Jul 2025",
      location: "Remote",
      bullets: [
        "Designed and built a stock-tracking and sales-management system for a construction materials business, covering pricing logic, returns, and reporting.",
        "Delivered role-based access and printable records for non-technical staff, plus alerts for stock and workflow events.",
      ],
    },
    {
      role: "JavaScript/Go Backend Developer",
      company: "TapToSign (via Upwork)",
      period: "March 2024 – May 2024",
      location: "Remote",
      bullets: [
        "Maintained backend services for an e-signature platform and implemented PDF-processing features in Go.",
        "Collaborated with a remote, international team under delivery deadlines.",
      ],
    },
    {
      role: "Front-End Developer Intern",
      company: "Addissystems",
      period: "May 2024 – November 2025",
      location: "Addis Ababa, Ethiopia",
      bullets: [
        "Built responsive interfaces in React in collaboration with designers, product managers, and backend developers.",
      ],
    },
  ],
  education: [
    {
      degree: "B.Sc. in Software Engineering",
      institution: "Addis Ababa Science and Technology University (AASTU)",
      period: "June 2022 – June 2024",
      location: "Addis Ababa, Ethiopia",
      details: "Graduated with distinction — CGPA: 3.49",
    },
  ],
  languages: [
    { name: "Amharic", level: "Native" },
    { name: "English", level: "Professional Working Proficiency" },
  ],
};

/**
 * Generates an ultra-crisp, LaTeX-inspired vector PDF resume in the browser
 * and triggers immediate download.
 */
export const generateResumePdf = (data: ResumeData = defaultResumeData): void => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "letter",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;
  let y = 42;

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  // Section Header Generator (LaTeX style uppercase with thin accent line)
  const drawSectionHeader = (title: string) => {
    checkPageBreak(30);
    y += 10;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(20, 24, 33);
    doc.text(title.toUpperCase(), margin, y);
    y += 4;
    doc.setDrawColor(180, 185, 195);
    doc.setLineWidth(0.75);
    doc.line(margin, y, pageWidth - margin, y);
    y += 10;
  };

  // 1. Header: Name & Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(15, 23, 42);
  doc.text(data.name, margin, y);
  y += 16;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(71, 85, 105);
  doc.text(data.title, margin, y);
  y += 13;

  // Contact Info Line (Location, Phone, Email)
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const contactText = `${data.location}  ·  ${data.phone}  ·  ${data.email}`;
  doc.text(contactText, margin, y);
  y += 12;

  // Links Line (Portfolio · GitHub · LinkedIn)
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(30, 58, 138); // Classic link navy blue
  
  let linkX = margin;
  doc.text("Portfolio", linkX, y);
  doc.link(linkX, y - 8, 38, 10, { url: data.portfolio });
  linkX += 42;
  
  doc.setTextColor(100, 116, 139);
  doc.text("·", linkX, y);
  linkX += 10;
  
  doc.setTextColor(30, 58, 138);
  doc.text("GitHub", linkX, y);
  doc.link(linkX, y - 8, 34, 10, { url: data.github });
  linkX += 38;
  
  doc.setTextColor(100, 116, 139);
  doc.text("·", linkX, y);
  linkX += 10;
  
  doc.setTextColor(30, 58, 138);
  doc.text("LinkedIn", linkX, y);
  doc.link(linkX, y - 8, 42, 10, { url: data.linkedin });
  y += 6;

  // 2. Profile Section
  drawSectionHeader("Profile");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.2);
  doc.setTextColor(30, 41, 59);
  const profileLines = doc.splitTextToSize(data.profile, contentWidth);
  doc.text(profileLines, margin, y, { lineHeightFactor: 1.35 });
  y += profileLines.length * 12.5;

  // 3. Technical Skills Section
  drawSectionHeader("Technical Skills");
  data.skills.forEach((skill) => {
    checkPageBreak(14);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    const catText = `${skill.category}: `;
    doc.text(catText, margin, y);
    const catWidth = doc.getTextWidth(catText);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(51, 65, 85);
    const itemsLines = doc.splitTextToSize(skill.items, contentWidth - catWidth);
    doc.text(itemsLines, margin + catWidth, y);
    y += Math.max(itemsLines.length * 12, 13);
  });

  // 4. Work Experience Section
  drawSectionHeader("Work Experience");
  data.experience.forEach((exp) => {
    checkPageBreak(35);
    // Role & Company (Left) and Period (Right)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.8);
    doc.setTextColor(15, 23, 42);
    const roleComp = `${exp.role} — ${exp.company}`;
    doc.text(roleComp, margin, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(71, 85, 105);
    const rightInfo = `${exp.period} · ${exp.location}`;
    const rightWidth = doc.getTextWidth(rightInfo);
    doc.text(rightInfo, pageWidth - margin - rightWidth, y);
    y += 11;

    // Bullet points
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    exp.bullets.forEach((bullet) => {
      checkPageBreak(18);
      const bulletIndent = 12;
      doc.text("•", margin + 2, y);
      const bulletLines = doc.splitTextToSize(bullet, contentWidth - bulletIndent);
      doc.text(bulletLines, margin + bulletIndent, y, { lineHeightFactor: 1.3 });
      y += bulletLines.length * 11.5 + 2;
    });
    y += 3;
  });

  // 5. Education Section
  drawSectionHeader("Education");
  data.education.forEach((edu) => {
    checkPageBreak(25);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.8);
    doc.setTextColor(15, 23, 42);
    doc.text(edu.degree, margin, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(71, 85, 105);
    const dateLoc = `${edu.period} · ${edu.location}`;
    const dateLocWidth = doc.getTextWidth(dateLoc);
    doc.text(dateLoc, pageWidth - margin - dateLocWidth, y);
    y += 11;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    doc.text(edu.institution, margin, y);
    y += 11;

    if (edu.details) {
      doc.text(`• ${edu.details}`, margin + 6, y);
      y += 12;
    }
  });

  // 6. Languages Section
  drawSectionHeader("Languages");
  checkPageBreak(15);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.2);
  doc.setTextColor(30, 41, 59);
  const langText = data.languages
    .map((l) => `${l.name} — ${l.level}`)
    .join("          ");
  doc.text(langText, margin, y);

  // Save / Trigger Download directly
  doc.save("Yihun_Shekuri_CV.pdf");
};
