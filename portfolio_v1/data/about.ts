// Semua konten halaman About ada di file ini, jadi cukup edit di sini.

const cvFileName = "CV_Fitria Alysa Yasmin_Full Stack Developer.pdf";

export const profile = {
  name: "Fitria Alysa Yasmin",
  nickname: "Alysa",
  role: "Junior Full Stack Developer & QA",
  location: "Jakarta, Indonesia",
  photo: "/PersonalPict.jpg",
  // encodeURIComponent supaya nama file yang ada spasinya tetap valid sebagai URL.
  cvUrl: `/${encodeURIComponent(cvFileName)}`,
  cvDownloadName: "CV-Fitria-Alysa-Yasmin.pdf",
  // First line is shown as a lead sentence, the rest as a normal paragraph.
  summary: [
    "I began in electronics engineering, learning to turn ideas into working systems.",
    "My D4 Electronics Engineering studies at Yogyakarta State University gave me a foundation in logic, systems, and practical experimentation. Today, I bring that approach to full-stack development: building responsive interfaces, connecting APIs, and creating functional web applications.",
  ],
  highlights: [
    { value: "3", label: "Full-stack apps shipped" },
    { value: "94–99%", label: "Test statement coverage" },
    { value: "345+", label: "Passing Jest/Supertest tests" },
  ],
};

export type SkillIcon = "code" | "monitor" | "server" | "database" | "shield" | "sparkles" | "flask" | "plug" | "rocket" | "pen";

export type SkillGroup = {
  title: string;
  /** Label for the filter button */
  short: string;
  icon: SkillIcon;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  { title: "Programming Languages", short: "Languages", icon: "code", items: ["JavaScript", "TypeScript", "HTML5", "CSS3", "C++"] },
  {
    title: "Frontend Development", short: "Frontend", icon: "monitor",
    items: ["React.js", "Next.js", "Redux Toolkit", "React Router", "Tailwind CSS", "DaisyUI", "Lucide React", "Framer Motion", "next-themes", "Vite"],
  },
  { title: "Backend Development", short: "Backend", icon: "server", items: ["Node.js", "Express.js", "RESTful API", "Socket.IO"] },
  { title: "Database & ORM", short: "Database", icon: "database", items: ["PostgreSQL", "MongoDB", "Sequelize", "Supabase", "SQL"] },
  {
    title: "Authentication & Security", short: "Security", icon: "shield",
    items: ["JWT", "bcrypt", "Google OAuth", "Supabase Auth", "Role-Based Access Control", "Rate Limiting"],
  },
  { title: "AI Integration", short: "AI", icon: "sparkles", items: ["Gemini AI", "Groq API", "AI Structured Output", "Prompt Engineering"] },
  {
    title: "Testing & Quality Assurance", short: "Testing & QA", icon: "flask",
    items: ["Jest", "Supertest", "Postman", "ESLint", "Unit Testing", "Integration Testing", "API Testing"],
  },
  {
    title: "Third-Party Services & APIs", short: "APIs", icon: "plug",
    items: ["Google Maps API", "Google Routes API", "Google Places API", "Leaflet", "OpenStreetMap", "Midtrans", "Cloudinary", "ImageKit"],
  },
  {
    title: "Development, Deployment & Documentation", short: "DevOps & Docs", icon: "rocket",
    items: ["Git", "GitHub", "npm", "Vercel", "AWS EC2", "Swagger", "OpenAPI"],
  },
  {
    title: "CMS & UI/UX", short: "CMS & UI/UX", icon: "pen",
    items: ["WordPress", "WordPress Plugins", "Figma", "UI/UX Design", "Prototyping", "Responsive Web Design"],
  },
];

export type Experience = {
  role: string;
  company?: string;
  type?: string;
  location?: string;
  period: string;
  highlights: string[];
  certificateUrl?: string;
};

export const experiences: Experience[] = [
  {
    role: "Narrative Designer",
    company: "Eternal Cube",
    type: "Freelance",
    period: "Oct 2025 – May 2026",
    highlights: [
      "Developed narrative concepts and dialogue for the mobile game Parahcuy 2, aligning conversations with gameplay, level design, character context, and player experience.",
      "Translated narrative and visual contexts into natural in-game dialogue while maintaining consistency with the overall storyline.",
      "Reviewed and refined dialogue to ensure narrative continuity across game scenes and interactions.",
    ],
  },
  {
    role: "WordPress Developer",
    company: "PT Mitra Sinergi Solusi Utama",
    type: "Freelance",
    period: "May 2025 – Jul 2025",
    highlights: [
      "Developed and delivered a responsive WordPress-based company website by implementing UI/UX designs into a functional custom theme.",
      "Configured WordPress plugins, page structures, content, and website functionality to improve performance and usability and support client business requirements.",
      "Managed content, landing pages, and website features using the WordPress CMS; optimized website structure and usability across desktop and mobile devices.",
    ],
  },
  {
    role: "Engineering Design",
    type: "Freelance",
    period: "Mar 2024 – Oct 2024",
    highlights: [
      "Completed the design of electronic component prototypes by creating circuit schematics and prototyping layouts using Fritzing.",
      "Improved the clarity of electronic prototype designs by creating simple 3D visualizations using Tinkercad to support the development process.",
    ],
  },
  {
    role: "Camera Person Intern",
    company: "Vocasia",
    type: "MSIB Internship",
    location: "Jakarta, Indonesia",
    period: "Feb 2022 – Jun 2022",
    highlights: [
      "Completed online course video production by operating a TV camera during filming in accordance with production standards.",
      "Improved the readiness of video materials for editing by processing, sorting, and compiling footage before submission to the editing team.",
      "Maintained a smooth content production process by assisting speakers during shooting sessions and ensuring technical needs were met.",
      "Contributed to the Vocasia graduation event by designing the event concept and materials, preparing documentation, and producing a nomination video.",
    ],
    certificateUrl: "https://bit.ly/4h23Sgi",
  },
  {
    role: "Digital Marketing",
    company: "Jakarta Digital Resources",
    location: "Yogyakarta, Indonesia",
    period: "Nov 2021 – Jan 2022",
    highlights: [
      "Improved the user experience of client websites by developing concepts and visual designs based on UI/UX principles and user needs.",
      "Developed and implemented client websites using WordPress, ensuring responsive and functional layouts across multiple devices.",
      "Increased audience engagement on social media by creating and managing promotional content for Instagram using Canva and CorelDRAW.",
    ],
  },
];

export type Education = {
  title: string;
  place: string;
  period: string;
  description: string;
};

export const education: Education[] = [
  {
    title: "Full Stack JavaScript Immersive",
    place: "Hacktiv8, Jakarta",
    period: "May 2026 – Sep 2026",
    description: "Built three full-stack projects — DOLAN, TeA, and BeryBox — with automated tests and API documentation.",
  },
  {
    title: "B.Sc. Applied (D4) Electronics Engineering",
    place: "Yogyakarta State University",
    period: "Sep 2019 – Nov 2024",
    description: "GPA 3.24 / 4.00.",
  },
];

export const certificateCategories = ["Programming", "Design & CMS", "Awards", "Others", "Language"] as const;

export type CertificateCategory = (typeof certificateCategories)[number];

export type Certificate = {
  category: CertificateCategory;
  title: string;
  issuer: string;
  year: string;
  /** Preview image in public/certificates/ */
  image?: string;
  /** Original file (Google Drive) */
  url?: string;
  /** Official verification page, when the issuer provides one */
  verifyUrl?: string;
};

// Source: Google Drive "Certificates" folder. Language test results are listed without
// a picture or link on purpose (they show scores); add them if you want to share them.
export const certificates: Certificate[] = [
  { category: "Programming", title: "Software Engineer Intern", issuer: "HackerRank", year: "2026", image: "/certificates/hackerrank-software-engineer-intern.jpg", url: "https://drive.google.com/file/d/1A1YTFw7W5gLJoewxzPrl6llE3QUgMZ4W/view" },
  { category: "Programming", title: "Problem Solving (Basic)", issuer: "HackerRank", year: "2026", image: "/certificates/hackerrank-problem-solving-basic.jpg", url: "https://drive.google.com/file/d/1p_wJcx2OKx0JBqcZ19vtKpIY4ahb-K4f/view" },
  { category: "Programming", title: "JavaScript (Basic)", issuer: "HackerRank", year: "2026", image: "/certificates/hackerrank-javascript-basic.jpg", url: "https://drive.google.com/file/d/1KyubjhQdcleFzcmDamI9sxxzCLZhf-wZ/view" },
  { category: "Programming", title: "React (Basic)", issuer: "HackerRank", year: "2026", image: "/certificates/hackerrank-react-basic.jpg", url: "https://drive.google.com/file/d/1yMb6ruse9U1_59tgpxlfb5CO2dwaC54Z/view" },
  { category: "Programming", title: "CSS (Basic)", issuer: "HackerRank", year: "2026", image: "/certificates/hackerrank-css-basic.jpg", url: "https://drive.google.com/file/d/1JV5uWOTcyygPcf3dAZKPrmkC8S3K39f2/view" },
  { category: "Programming", title: "Belajar Dasar Pemrograman JavaScript", issuer: "Dicoding", year: "2026", image: "/certificates/dicoding-dasar-pemrograman-javascript.jpg", url: "https://drive.google.com/file/d/1YUGFGtoJIS4VLqeVRkGiAKuBLL6bYpCl/view", verifyUrl: "https://www.dicoding.com/certificates/07Z6QWJ7MZQR" },
  { category: "Programming", title: "Belajar Dasar Pemrograman Web", issuer: "Dicoding", year: "2026", image: "/certificates/dicoding-dasar-pemrograman-web.jpg", url: "https://drive.google.com/file/d/1f2dW9fLbZ2ucHJcSQlM1O46vw9cWx4QP/view", verifyUrl: "https://www.dicoding.com/certificates/NVP7NLMJRZR0" },
  { category: "Programming", title: "Belajar Dasar AI", issuer: "Dicoding", year: "2026", image: "/certificates/dicoding-dasar-ai.jpg", url: "https://drive.google.com/file/d/1KA13oqGZXzRiUDGzaI05empLo40sgqhx/view", verifyUrl: "https://www.dicoding.com/certificates/NVP7N9EJVZR0" },
  { category: "Programming", title: "Technical Workshop: JavaScript", issuer: "Hacktiv8", year: "2026", image: "/certificates/hacktiv8-technical-workshop.jpg", url: "https://drive.google.com/file/d/1nS9sYzs9A4oOk3V3FSA_UVe_oyJTGoV8/view" },
  { category: "Programming", title: "DevCoach 180: Deploy Apps with CI/CD", issuer: "Dicoding Event", year: "2024", image: "/certificates/dicoding-devcoach-cicd.jpg", url: "https://drive.google.com/file/d/1UgQpWeZyyOIeJdFMog-KlHEnLtppLRkd/view" },
  { category: "Programming", title: "Version Control with Git", issuer: "Coursera · Atlassian", year: "2022", image: "/certificates/coursera-version-control-git.jpg", url: "https://drive.google.com/file/d/1Pj72q7S5CwFzuM14H98PYTVFkae1ZwkY/view", verifyUrl: "https://coursera.org/verify/LUBBBMN88D7F" },
  { category: "Design & CMS", title: "UI/UX Research & Design Intensive Bootcamp", issuer: "MySkill", year: "2025", image: "/certificates/myskill-uiux-bootcamp.jpg", url: "https://drive.google.com/file/d/1F6iF8WuYIMnbKZ3LvOvnCz6vVjMwEPev/view" },
  { category: "Design & CMS", title: "UI/UX Final Project Mentoring (Mastery)", issuer: "MySkill", year: "2025", image: "/certificates/myskill-uiux-final-project.jpg", url: "https://drive.google.com/file/d/1QuncDsNgr1psUegjtdlU3vgEdY5bvB8z/view" },
  { category: "Design & CMS", title: "Website Development with WordPress Bootcamp", issuer: "MySkill", year: "2026", image: "/certificates/myskill-wordpress-bootcamp.jpg", url: "https://drive.google.com/file/d/1DFdNpdaRjnrV2xvzbZFd6TDMPpodU68J/view" },
  { category: "Design & CMS", title: "UI Design for Mobile App", issuer: "Rubrik Grafis", year: "2021", image: "/certificates/rubrik-grafis-ui-mobile.jpg", url: "https://drive.google.com/file/d/1Lx7hvAGxA3FU_Fwoov3mdnkYajV0P5hq/view" },
  { category: "Awards", title: "Gold Medal — World Youth Invention and Innovation Award", issuer: "WYIIA", year: "2021", image: "/certificates/wyiia-gold-medal-2021.jpg", url: "https://drive.google.com/file/d/1RlIYnV9ytSKpLTvHQ02ND9DKlSKrniRe/view" },
  { category: "Awards", title: "2nd Place — Olimpiade Vokasi Indonesia", issuer: "Universitas Negeri Yogyakarta", year: "2022", image: "/certificates/olimpiade-vokasi-2nd-2022.jpg", url: "https://drive.google.com/file/d/11NqxeVaoByyoMFkaosMy73UU6AgJwc3x/view" },
  { category: "Awards", title: "3rd Place — Sunan Gunung Djati Robotic Competition", issuer: "UIN Sunan Gunung Djati Bandung", year: "2021", image: "/certificates/sgdrc-3rd-2021.jpg", url: "https://drive.google.com/file/d/1_rXSQudn9JcclCgac_h_5Gc7ameabvOq/view" },
  { category: "Awards", title: "Team Lead — National Student Poster Competition", issuer: "FMIPA UNY", year: "2022", image: "/certificates/lomba-poster-nasional-2022.jpg", url: "https://drive.google.com/file/d/1fYOhAAZTChm4Ta3xuJER9QDcCi2G4j73/view" },
  { category: "Others", title: "Internship: Camera Person (MSIB)", issuer: "Vocasia", year: "2022", image: "/certificates/vocasia-internship.jpg", url: "https://drive.google.com/file/d/1oX0ecHJAsyDLtFyY7Yyqk8OUkevhFEOK/view" },
  { category: "Others", title: "Microsoft Excel Basic to Advance Bootcamp", issuer: "MySkill", year: "2025", image: "/certificates/myskill-excel-bootcamp.jpg", url: "https://drive.google.com/file/d/18LV8K4ZRNLRC1Ee8wWMRmgveLPoxrR2Q/view" },
  { category: "Others", title: "Excel Final Project Report (Mastery)", issuer: "MySkill", year: "2025", image: "/certificates/myskill-excel-final-project.jpg", url: "https://drive.google.com/file/d/1ePzRjC-ZjlNGvpCAAcnbrPhODdn_oFNg/view" },
  { category: "Language", title: "TOEFL ITP", issuer: "ETS", year: "2026" },
  { category: "Language", title: "Duolingo English Test", issuer: "Duolingo", year: "2022" },
];
