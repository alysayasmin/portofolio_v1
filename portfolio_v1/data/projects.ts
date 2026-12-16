import type { Project } from "@/types/project";

const projectImage = "/Project/projectDumy.png";

const dolanDir = "/Project/DOLAN";

const dolan: Project = {
  id: "dolan",
  slug: "dolan",
  title: "DOLAN",
  subtitle: "AI-Powered Social Travel Planning Platform",
  description:
    "An AI-powered social travel planning platform that generates personalized itineraries, estimates budgets, and connects travelers in real time.",
  category: "Full Stack",
  technologies: ["Next.js", "Express.js", "PostgreSQL", "Gemini AI", "Socket.IO"],
  image: `${dolanDir}/Dolan Home.png`,
  overview: [
    "DOLAN is an AI-powered social travel planning platform developed in September 2026 as a collaborative full-stack project during the Hacktiv8 Full Stack JavaScript Immersive Program. Designed for solo travelers, backpackers, and travel groups, DOLAN simplifies the often complicated process of planning trips, estimating expenses, discovering destinations, and coordinating with travel companions by integrating these activities into a single web application accessible across desktop and mobile devices.",
    "The platform leverages Gemini AI to generate personalized travel itineraries based on users' preferences, destinations, travel duration, and budget. It integrates Google Maps services for intelligent route planning and utilizes backend processing for automated budget calculations. DOLAN also incorporates real-time communication through Socket.IO, enabling travelers to connect, exchange messages, receive notifications, and collaborate on their trips.",
    "By combining artificial intelligence, social networking, and travel management, DOLAN aims to deliver a more efficient, personalized, and collaborative travel planning experience.",
  ],
  features: [
    "AI-powered personalized itinerary generation",
    "Automated travel budget estimation",
    "Destination discovery and route planning",
    "Real-time chat and notifications",
    "Secure authentication and role-based authorization",
    "Location sharing and privacy controls",
    "PDF itinerary export",
    "Public and private trip sharing",
    "Versioned itinerary storage",
    "AI generation retry and job recovery",
  ],
  contributions:
    "As a Full Stack Developer with a primary focus on backend development and AI integration, I contributed to developing the authentication and authorization system, AI-powered itinerary generation, automated budget calculations, and Google Routes integration. I also implemented real-time communication features, privacy controls, secure itinerary sharing, and recovery mechanisms to improve application reliability.",
  techStack: [
    { label: "Frontend", items: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"] },
    { label: "Backend", items: ["Node.js", "Express.js", "RESTful API", "Socket.IO"] },
    { label: "Database & ORM", items: ["PostgreSQL", "Supabase", "Sequelize"] },
    { label: "Authentication", items: ["Supabase Auth", "Role-Based Access Control"] },
    { label: "AI Integration", items: ["Gemini AI", "Structured Output"] },
    { label: "Third-Party APIs", items: ["Google Maps API", "Google Routes API", "Google Places API"] },
    { label: "Development Tools", items: ["Git", "GitHub", "npm"] },
  ],
  repository: "https://github.com/Dolan-Project/dolan-repo",
  liveDemo: "https://app.dolanan.my.id/",
  gallery: [
    { src: `${dolanDir}/Register Page.png`, alt: "DOLAN register page", width: 1440, height: 693 },
    { src: `${dolanDir}/image 19.png`, alt: "Create-trip form with destination, dates, travelers, and budget", width: 1440, height: 1118 },
    { src: `${dolanDir}/image 18.png`, alt: "Destination discovery page listing Indonesian provinces", width: 1478, height: 2557 },
    { src: `${dolanDir}/App UI.png`, alt: "DOLAN mobile home screen", width: 1080, height: 1920 },
    { src: `${dolanDir}/Coverage Testing 1.png`, alt: "Test coverage report, part 1", width: 754, height: 750 },
    { src: `${dolanDir}/Coverage testing 2.png`, alt: "Test coverage report, part 2", width: 1079, height: 708 },
    { src: `${dolanDir}/Coverage testing 3.png`, alt: "Test coverage report, part 3", width: 754, height: 750 },
  ],
};

const beryBoxDir = "/Project/BeryBox";

const beryBox: Project = {
  id: "berybox",
  slug: "berybox",
  title: "BeryBox",
  subtitle: "Sustainable Donation & Bartering Platform",
  description:
    "A sustainable social platform that connects individuals and verified organizations through item donations, AI-assisted bartering, real-time communication, and location-based services to promote a circular economy.",
  category: "Full Stack",
  technologies: ["React.js", "Express.js", "PostgreSQL", "Gemini AI", "Socket.IO"],
  image: `${beryBoxDir}/BeryBox Hero.png`,
  overview: [
    "BeryBox is a full-stack social platform developed in July 2026 as a collaborative project during the Hacktiv8 Full Stack JavaScript Immersive Program. Designed for individuals, communities, and charitable organizations, BeryBox aims to reduce waste and promote sustainability by encouraging users to donate, exchange, and reuse valuable items instead of discarding them.",
    "Accessible through web browsers, the platform connects individuals with verified organizations and enables users to donate, claim, and barter items within a centralized digital ecosystem. BeryBox integrates Gemini AI and Groq to support intelligent item matching and AI-assisted conversations, while Socket.IO facilitates real-time communication and notifications. The platform also integrates Leaflet and OpenStreetMap for location-based organization discovery, ImageKit for image management, and Midtrans for courier payment transactions.",
    "By combining artificial intelligence, real-time communication, and location-based services, BeryBox promotes a circular economy while making donations, resource sharing, and community collaboration more accessible, efficient, and secure.",
  ],
  features: [
    "Item donation and claiming system",
    "AI-assisted item bartering and matching",
    "AI-powered chatbot",
    "Real-time chat and notifications",
    "Location-based organization discovery",
    "Organization registration and verification",
    "Role-based authentication and authorization",
    "Integrated courier payment system",
    "Image upload and management",
    "User reviews and reporting system",
    "Dedicated admin CMS",
    "REST API security and rate limiting",
  ],
  contributions:
    "As a Full Stack Developer, I contributed to developing multi-role application workflows, including item listings, donation claims, barter requests, and organization management. I also contributed to integrating real-time communication, AI-assisted features, third-party services, and secure REST APIs to support a reliable and interactive user experience.",
  techStack: [
    { label: "Frontend", items: ["React.js", "Redux Toolkit", "Tailwind CSS", "Vite"] },
    { label: "Backend", items: ["Node.js", "Express.js", "RESTful API", "Socket.IO"] },
    { label: "Database & ORM", items: ["PostgreSQL", "Sequelize"] },
    { label: "Authentication & Security", items: ["JWT", "Role-Based Access Control", "Owner-Based Authorization", "Rate Limiting"] },
    { label: "AI Integration", items: ["Gemini AI", "Groq API", "Local Fallback Logic"] },
    { label: "Maps & Geolocation", items: ["Leaflet", "OpenStreetMap"] },
    { label: "Media Management", items: ["ImageKit"] },
    { label: "Payment Gateway", items: ["Midtrans"] },
    { label: "Testing", items: ["Jest", "Supertest"] },
    { label: "Development Tools", items: ["Git", "GitHub", "npm"] },
  ],
  repository: "https://github.com/BeryBox-Grup-Project/BeryBox",
  liveDemo: "https://www.berybox.web.id/register",
  gallery: [
    { src: `${beryBoxDir}/Landing Page.png`, alt: "BeryBox landing page", width: 1934, height: 3652 },
    { src: `${beryBoxDir}/Login Page.png`, alt: "BeryBox login page", width: 1920, height: 919 },
    { src: `${beryBoxDir}/Regist Page.png`, alt: "BeryBox registration page", width: 1909, height: 1006 },
  ],
};

const misitamaDir = "/Project/MISITAMA";

const misitama: Project = {
  id: "misitama",
  slug: "misitama",
  title: "MISITAMA",
  subtitle: "Corporate Company Profile Website",
  description:
    "A responsive WordPress company profile website for PT Mitra Sinergi Solusi Utama, built to establish the company's digital presence and present its services to clients and partners.",
  category: "Frontend",
  technologies: ["WordPress", "WordPress Plugins", "Responsive Web Design"],
  image: `${misitamaDir}/Misitama Hero.png`,
  overview: [
    "MISITAMA is a responsive corporate website developed for PT Mitra Sinergi Solusi Utama between May and July 2025 as a professional freelance project. The website was designed to establish the company's digital presence, communicate its business information, and provide an accessible platform for potential clients and business partners to learn about the company and its services.",
    "Built using WordPress, the website translates UI/UX designs into functional and responsive web pages. The development process involved configuring WordPress plugins, organizing website content, implementing page structures, and adapting website functionality to meet the client's business requirements.",
    "By combining professional visual design, responsive layouts, and content management capabilities, MISITAMA provides a user-friendly corporate website that supports the company's digital branding and business communication across desktop and mobile devices.",
  ],
  features: [
    "Professional company profile",
    "Responsive website design",
    "WordPress content management system",
    "Corporate information and service presentation",
    "WordPress plugin integration",
    "Structured website navigation",
    "Cross-device usability",
  ],
  contributions:
    "As a Freelance WordPress Developer, I was responsible for translating UI/UX designs into functional website pages, configuring WordPress plugins, implementing website layouts, and managing content structures according to the client's business requirements. I also optimized the website's responsiveness and usability to ensure a consistent experience across desktop and mobile devices.",
  techStack: [
    { label: "CMS", items: ["WordPress"] },
    { label: "Integration", items: ["WordPress Plugins"] },
    { label: "Design & Implementation", items: ["UI/UX Design", "Responsive Web Design"] },
    { label: "Content Management", items: ["WordPress CMS"] },
  ],
  liveDemo: "https://misitama.co.id/",
  gallery: [
    { src: `${misitamaDir}/Landing Page.png`, alt: "MISITAMA landing page", width: 1920, height: 4791 },
    { src: `${misitamaDir}/About Company Page.png`, alt: "MISITAMA about company page", width: 1920, height: 3486 },
    { src: `${misitamaDir}/Services Page.png`, alt: "MISITAMA services page", width: 1920, height: 6286 },
    { src: `${misitamaDir}/Product Description Page.png`, alt: "MISITAMA product description page", width: 1920, height: 4488 },
  ],
};

export const projects: Project[] = [
  dolan,
  beryBox,
  misitama,
  { id: "project-01", slug: "project-01", title: "Lorem Ipsum Atlas", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Full Stack", technologies: ["Next.js", "TypeScript", "PostgreSQL"], image: projectImage },
  { id: "project-02", slug: "project-02", title: "Lorem Ipsum Studio", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Frontend", technologies: ["React", "Tailwind CSS", "Figma"], image: projectImage },
  { id: "project-03", slug: "project-03", title: "Lorem Ipsum Core", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Backend", technologies: ["Node.js", "Express", "REST API"], image: projectImage },
  { id: "project-04", slug: "project-04", title: "Lorem Ipsum Flow", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Full Stack", technologies: ["Next.js", "Prisma", "SQL"], image: projectImage },
  { id: "project-05", slug: "project-05", title: "Lorem Ipsum Canvas", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Frontend", technologies: ["TypeScript", "CSS", "Accessibility"], image: projectImage },
  { id: "project-06", slug: "project-06", title: "Lorem Ipsum Engine", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", category: "Backend", technologies: ["Node.js", "Database", "Testing"], image: projectImage },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
