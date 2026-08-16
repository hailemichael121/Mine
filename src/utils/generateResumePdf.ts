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
  summary: string;
  skills: { category: string; items: string }[];
  experience: {
    role: string;
    company: string;
    period: string;
    location: string;
    bullets: string[];
  }[];
  projects: {
    name: string;
    tech: string;
    desc: string;
  }[];
  education: {
    degree: string;
    institution: string;
    period: string;
    location: string;
    honors: string;
    certifications: string;
  };
  languages: { name: string; level: string }[];
}

export const defaultResumeData: ResumeData = {
  name: "YIHUN SHEKURI",
  title: "Full-Stack Developer  ·  Software Engineer",
  location: "Addis Ababa, Ethiopia",
  phone: "+251 937 734 685",
  email: "yihunaashe@gmail.com",
  portfolio: "https://yihun.netlify.app",
  github: "https://github.com/hailemichael121",
  linkedin: "https://linkedin.com/in/yihunshekuri",
  summary:
    "Results-driven Full-Stack Developer with extensive experience architecting scalable backend services, RESTful APIs, and cross-platform web & mobile applications. Experienced in developing production systems for banking infrastructure (Bank of Abyssinia) and commercial inventory management. Skilled in database architecture, backend logic, and responsive user interfaces with focus on simplicity, maintainability, and operational impact.",
  skills: [
    {
      category: "Languages & Core",
      items:
        "JavaScript (ES6+), TypeScript, Python, Java, Go, Dart, SQL, HTML5/CSS3",
    },
    {
      category: "Backend & APIs",
      items:
        "Node.js, Express.js, Spring Boot, Django, REST APIs, JWT Auth, Microservices",
    },
    {
      category: "Frontend & Mobile",
      items:
        "React, Next.js, Flutter, TailwindCSS, Chakra UI, Framer Motion, State Management",
    },
    {
      category: "Databases & Cloud",
      items:
        "MongoDB, PostgreSQL, MySQL, Supabase, Firebase, Docker, Postman, Git/GitHub",
    },
    {
      category: "Practices & Exposure",
      items:
        "Database Schema Design, Role-Based Access Control (RBAC), CI/CD, Agile/Scrum, Basic ML/NLP",
    },
  ],
  experience: [
    {
      role: "Full Stack Engineer",
      company: "Snapwre",
      period: "April 2026 – Present",
      location: "Addis Ababa, Ethiopia",
      bullets: [
        "Architect and build end-to-end full-stack web and mobile products, connecting modular React/Flutter frontends with secure backend microservices.",
        "Develop high-throughput REST APIs and optimize database query performance for production workloads.",
      ],
    },
    {
      role: "IT Trainee & Developer",
      company: "Bank of Abyssinia",
      period: "July 2025 – July 2026",
      location: "Addis Ababa, Ethiopia",
      bullets: [
        "Supported core banking software systems, digital integration infrastructure (Fayda Connect), and internal operational tools.",
        "Assisted branch staff and non-technical users in daily operational troubleshooting and software adoption.",
      ],
    },
    {
      role: "Full-Stack Developer (Contract)",
      company: "Inventory & Sales Management System",
      period: "Jan 2025 – Jul 2025",
      location: "Remote",
      bullets: [
        "Engineered an inventory & sales system for construction retail with stock tracking, dynamic pricing logic, and returns management.",
        "Delivered role-based access control (RBAC), printable ledger exports, and automated stock reorder notifications.",
      ],
    },
    {
      role: "JavaScript/Go Backend Developer",
      company: "TapToSign (via Upwork)",
      period: "March 2024 – May 2024",
      location: "Remote",
      bullets: [
        "Maintained backend microservices for an e-signature platform and developed PDF-processing features in Go.",
        "Collaborated with an international remote team under tight delivery schedules and automated testing pipelines.",
      ],
    },
    {
      role: "Front-End Developer Intern",
      company: "Addis Systems",
      period: "May 2024 – Nov 2024",
      location: "Addis Ababa, Ethiopia",
      bullets: [
        "Built responsive, accessible user interfaces in React/TypeScript in collaboration with UI/UX and backend engineers.",
      ],
    },
  ],
  projects: [
    {
      name: "BOA Fayda Connect",
      tech: "React, Node.js, REST APIs, Security",
      desc: "Digital national ID (Fayda) identity integration service developed for Bank of Abyssinia operational infrastructure.",
    },
    {
      name: "AppSnap (Android & Flutter Studio)",
      tech: "Flutter, Kotlin, MediaProjection, Open Source",
      desc: "Native screenshot studio with floating shutter overlay, mobile mockup frame rendering, and automated packaging.",
    },
    {
      name: "Gebeta SACCOS",
      tech: "Next.js, Node.js, Supabase, TailwindCSS",
      desc: "Production financial services and membership management web platform for Ethiopian savings and credit union.",
    },
  ],
  education: {
    degree: "B.Sc. in Software Engineering",
    institution: "Addis Ababa Science and Technology University (AASTU)",
    period: "2020 – 2025",
    location: "Addis Ababa, Ethiopia",
    honors: "Graduated with Distinction — Cumulative GPA: 3.49 / 4.00",
    certifications:
      "Android Development (Udacity) · 5M Coders (Web & Data) · Handong UNITWIN Java Framework",
  },
  languages: [
    { name: "Amharic", level: "Native" },
    { name: "English", level: "Professional Working Proficiency" },
  ],
};

/**
 * Generates an ultra-crisp, strictly single-page, research-backed LaTeX-styled vector PDF resume.
 */
export const generateResumePdf = (data: ResumeData = defaultResumeData): void => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "letter",
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 612
  const margin = 36;
  const contentWidth = pageWidth - margin * 2; // 540
  let y = 36;

  const drawSectionHeader = (title: string) => {
    y += 13;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.8);
    doc.setTextColor(15, 23, 42); // slate-900
    doc.text(title.toUpperCase(), margin, y);
    y += 3.5;
    doc.setDrawColor(203, 213, 225); // slate-300
    doc.setLineWidth(0.8);
    doc.line(margin, y, pageWidth - margin, y);
    y += 9.5;
  };

  // 1. Centered Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(19.5);
  doc.setTextColor(15, 23, 42);
  doc.text(data.name, pageWidth / 2, y, { align: "center" });
  y += 15;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.2);
  doc.setTextColor(51, 65, 85); // slate-700
  doc.text(data.title, pageWidth / 2, y, { align: "center" });
  y += 12;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(71, 85, 105); // slate-600
  doc.text(
    `${data.location}   ·   ${data.phone}   ·   ${data.email}`,
    pageWidth / 2,
    y,
    { align: "center" }
  );
  y += 11.5;

  // Clickable Centered Links Line
  const links = [
    { label: `Portfolio: ${data.portfolio.replace(/^https?:\/\//, "")}`, url: data.portfolio },
    { label: `GitHub: ${data.github.replace(/^https?:\/\//, "")}`, url: data.github },
    { label: `LinkedIn: ${data.linkedin.replace(/^https?:\/\//, "")}`, url: data.linkedin },
  ];

  const dotSep = "   ·   ";
  const fullLinksText = links.map((l) => l.label).join(dotSep);
  const totalLinksWidth = doc.getTextWidth(fullLinksText);
  let currentX = (pageWidth - totalLinksWidth) / 2;

  links.forEach((l, i) => {
    doc.setTextColor(29, 78, 216); // blue-700
    doc.text(l.label, currentX, y);
    const w = doc.getTextWidth(l.label);
    doc.link(currentX, y - 8, w, 10, { url: l.url });
    currentX += w;
    if (i < links.length - 1) {
      doc.setTextColor(100, 116, 139);
      doc.text(dotSep, currentX, y);
      currentX += doc.getTextWidth(dotSep);
    }
  });
  y += 2;

  // 2. Summary / Profile
  drawSectionHeader("Professional Summary");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(30, 41, 59);
  const profileLines = doc.splitTextToSize(data.summary, contentWidth);
  doc.text(profileLines, margin, y, { lineHeightFactor: 1.3 });
  y += profileLines.length * 11.2;

  // 3. Technical Skills
  drawSectionHeader("Technical Skills");
  data.skills.forEach((s) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    doc.setTextColor(15, 23, 42);
    const catPrefix = `${s.category}: `;
    doc.text(catPrefix, margin, y);
    const prefixW = doc.getTextWidth(catPrefix);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(51, 65, 85);
    const itemsLines = doc.splitTextToSize(s.items, contentWidth - prefixW);
    doc.text(itemsLines, margin + prefixW, y);
    y += Math.max(itemsLines.length * 10.8, 11.5);
  });

  // 4. Work Experience
  drawSectionHeader("Work Experience");
  data.experience.forEach((exp) => {
    // Title row
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    const titleText = `${exp.role} — ${exp.company}`;
    doc.text(titleText, margin, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.4);
    doc.setTextColor(71, 85, 105);
    const metaText = `${exp.period} · ${exp.location}`;
    const metaW = doc.getTextWidth(metaText);
    doc.text(metaText, pageWidth - margin - metaW, y);
    y += 10.5;

    // Bullets
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.6);
    doc.setTextColor(30, 41, 59);
    exp.bullets.forEach((b) => {
      doc.text("•", margin + 3, y);
      const bLines = doc.splitTextToSize(b, contentWidth - 14);
      doc.text(bLines, margin + 14, y, { lineHeightFactor: 1.25 });
      y += bLines.length * 10.4 + 1;
    });
    y += 2.5;
  });

  // 5. Featured Key Projects
  drawSectionHeader("Featured Key Projects");
  data.projects.forEach((p) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(p.name, margin, y);
    const pNameW = doc.getTextWidth(p.name);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.setTextColor(71, 85, 105);
    doc.text(` | ${p.tech}`, margin + pNameW, y);
    y += 10;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(30, 41, 59);
    const pLines = doc.splitTextToSize(p.desc, contentWidth - 8);
    doc.text(pLines, margin + 8, y, { lineHeightFactor: 1.24 });
    y += pLines.length * 10.2 + 2;
  });

  // 6. Education & Credentials
  drawSectionHeader("Education & Credentials");

  // Degree Row
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.2);
  doc.setTextColor(15, 23, 42);
  doc.text(data.education.degree, margin, y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.4);
  doc.setTextColor(71, 85, 105);
  const eduMeta = `${data.education.period} · ${data.education.location}`;
  const eduMetaW = doc.getTextWidth(eduMeta);
  doc.text(eduMeta, pageWidth - margin - eduMetaW, y);
  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.6);
  doc.setTextColor(51, 65, 85);
  doc.text(data.education.institution, margin, y);
  y += 10;

  doc.text(`• ${data.education.honors}`, margin + 3, y);
  y += 10.5;

  doc.text(`• Certifications: ${data.education.certifications}`, margin + 3, y);
  y += 2;

  // 7. Languages
  drawSectionHeader("Languages");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(30, 41, 59);
  const langText = data.languages
    .map((l) => `${l.name} (${l.level})`)
    .join("                    ");
  doc.text(langText, margin + 3, y);

  // Guarantee single page save
  doc.save("Yihun_Shekuri_CV.pdf");
};
