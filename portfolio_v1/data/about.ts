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
  summary:
    "Hacktiv8 Full Stack JavaScript Immersive graduate who has built three full-stack applications end to end — from PostgreSQL and REST APIs to React and Next.js interfaces. I care about software that actually works, so every project ships with automated tests and documented APIs.",
  highlights: [
    { value: "3", label: "Full-stack apps shipped" },
    { value: "94–99%", label: "Test statement coverage" },
    { value: "345+", label: "Passing Jest/Supertest tests" },
  ],
};

export const skillGroups = [
  { title: "Frontend", items: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Vite"] },
  { title: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "JWT & bcrypt", "Socket.IO", "Supabase"] },
  { title: "Database", items: ["PostgreSQL", "Sequelize", "MongoDB"] },
  { title: "Testing & QA", items: ["Jest", "Supertest", "Postman", "Swagger/OpenAPI", "Test coverage"] },
  { title: "Integrations", items: ["Gemini AI", "Groq", "Google Maps APIs", "Midtrans", "Cloudinary", "ImageKit"] },
  { title: "Tools", items: ["Git & GitHub", "Vercel", "AWS EC2", "Figma", "WordPress"] },
];

export type TimelineItem = {
  period: string;
  title: string;
  place: string;
  description: string;
};

export const timeline: TimelineItem[] = [
  {
    period: "May 2026 – Sep 2026",
    title: "Full Stack JavaScript Immersive",
    place: "Hacktiv8, Jakarta",
    description: "Built three full-stack projects — DOLAN, TeA, and BeryBox — with automated tests and API documentation.",
  },
  {
    period: "Oct 2025 – May 2026",
    title: "Narrative Designer (Freelance)",
    place: "Eternal Cube",
    description: "Wrote narrative concepts and dialogue for the mobile game Parahcuy 2 and reviewed scenes for story consistency.",
  },
  {
    period: "May 2025 – Jul 2025",
    title: "WordPress Developer (Freelance)",
    place: "PT Mitra Sinergi Solusi Utama",
    description: "Turned UI/UX designs into a responsive custom theme and checked usability on desktop and mobile.",
  },
  {
    period: "Sep 2019 – Nov 2024",
    title: "B.Sc. Applied (D4) Electronics Engineering",
    place: "Yogyakarta State University",
    description: "GPA 3.24 / 4.00.",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  // Opsional: taruh file gambar di public/certificates/ lalu isi path-nya,
  // contoh "/certificates/hackerrank-react.png". Kalau kosong, kartu tetap tampil tanpa gambar.
  image?: string;
  // Opsional: link verifikasi (Credly, Dicoding, Coursera, dll).
  url?: string;
};

export const certificates: Certificate[] = [
  { title: "Software Engineer Intern Assessment", issuer: "HackerRank", year: "2026" },
  { title: "React (Basic) & JavaScript (Basic)", issuer: "HackerRank", year: "2026" },
  { title: "Belajar Dasar Pemrograman JavaScript", issuer: "Dicoding x DBS", year: "2026" },
  { title: "Fullstack Intensive Bootcamp", issuer: "MySkill", year: "2025" },
  { title: "UI-UX Research and Design", issuer: "MySkill", year: "2025" },
  { title: "Version Control with Git", issuer: "Coursera", year: "2022" },
];

export const achievements = [
  { title: "1st Place — World Youth Invention and Innovation Awards", year: "2021" },
  { title: "2nd Place — Olimpiade Vokasi Indonesia", year: "2022" },
  { title: "3rd Place — Sunan Gunung Djati Robotic Competition", year: "2021" },
];
