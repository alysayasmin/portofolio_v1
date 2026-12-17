import type { Project } from "@/types/project";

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

const potoPotoDir = "/Project/PotoPoto";

const potoPoto: Project = {
  id: "potopoto",
  slug: "potopoto",
  title: "PotoPoto",
  subtitle: "Online Vintage Photobooth",
  description:
    "An online vintage photobooth that captures four webcam photos with retro filters and composes them into a downloadable photo strip, with an admin panel for managing frames.",
  category: "Full Stack",
  technologies: ["Next.js", "TypeScript", "MongoDB", "Cloudinary", "Canvas API"],
  image: `${potoPotoDir}/PotoPoto Hero.png`,
  overview: [
    "PotoPoto is an online vintage photobooth I built as a personal full-stack project between September and December 2026. It recreates the experience of a classic photo booth in the browser: users step behind the curtain, pick a film filter, pose for four automatic shots, and walk away with a printed-style photo strip.",
    "The booth runs entirely on the client. The webcam feed is previewed live with one of three filters (B&W, Warm, and 80's), each photo is captured after a 3-2-1 countdown, and the HTML Canvas compositor draws the filtered photos into the transparent windows of the chosen frame before exporting the strip as a PNG. Photos never leave the user's browser.",
    "Frames are managed through a protected admin panel. Uploaded PNG overlays are validated on the server, stored in Cloudinary, and tracked in MongoDB, so new frames can be published or unpublished without redeploying the site.",
  ],
  features: [
    "Live camera preview with B&W, Warm, and 80's filters",
    "Automatic four-shot capture with a 3-2-1 countdown",
    "Frame picker with a live preview of the composed strip",
    "Canvas-based photo strip composition and PNG download",
    "Retake flow that keeps the chosen filter and frame",
    "Privacy-first: photos stay in the browser and are never uploaded",
    "Admin panel to upload, publish, unpublish, and delete frames",
    "Server-side PNG validation and Cloudinary storage",
    "Secure admin sessions with hashed tokens and login throttling",
    "Session recovery after refresh using sessionStorage",
  ],
  contributions:
    "I designed and built PotoPoto end to end as a solo project: the vintage booth UI, the camera and filter pipeline, the Canvas compositor for photo strips, and the guarded multi-step booth flow. On the backend, I implemented the admin authentication, frame upload validation, Cloudinary storage, and MongoDB data models, then wrote automated tests and deployed the app to Vercel.",
  techStack: [
    { label: "Frontend", items: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"] },
    { label: "Browser APIs", items: ["MediaDevices (Webcam)", "Canvas API", "sessionStorage"] },
    { label: "Backend", items: ["Next.js Route Handlers", "Node.js"] },
    { label: "Database & ORM", items: ["MongoDB", "Mongoose"] },
    { label: "Media Management", items: ["Cloudinary", "Sharp"] },
    { label: "Authentication & Security", items: ["Hashed Session Tokens", "Origin Checks", "Rate Limiting"] },
    { label: "Testing", items: ["Node.js Test Runner"] },
    { label: "Deployment", items: ["Vercel"] },
  ],
  repository: "https://github.com/alysayasmin/poto-poto-photobooth-",
  liveDemo: "https://potopoto.vercel.app/",
};

const cosmicLetterDir = "/Project/CosmicLetter";

const cosmicLetter: Project = {
  id: "cosmic-letter",
  slug: "cosmic-letter",
  title: "Cosmic Letter",
  subtitle: "Anonymous Letters to the Stars",
  description:
    "A poetic web app where visitors pick a star, write an anonymous letter, and release it to the cosmos, then revisit the letters they have sent from their device.",
  category: "Full Stack",
  technologies: ["Astro", "TypeScript", "React.js", "Tailwind CSS", "Express.js"],
  image: `${cosmicLetterDir}/Landing Page.webp`,
  overview: [
    "Cosmic Letter is a small, poetic web app I built as a personal project. It started in August 2026 as a three-hour MVP, planned with its own PRD and RFC, and was later extended with a REST API in December 2026. The idea is simple: write a thought, wish, or message and release it to the stars without signing your name. No accounts, no names, no return address.",
    "Visitors choose a destination from a catalog of stars and galaxies such as Sirius, Vega, Betelgeuse, Polaris, the Andromeda Galaxy, and the Orion Nebula, write a letter of up to 500 characters, and send it off with a confirmation that it is traveling to their chosen star. Each browser gets an anonymous device ID, so visitors can look back at the letters they have sent without creating an account.",
    "The interface is built with Astro and TypeScript over an animated constellation background, with a focus on accessibility: clear labels, keyboard-friendly controls, large text, and strong contrast.",
  ],
  features: [
    "Star and galaxy destination picker",
    "Anonymous letter writing with a live 500-character counter",
    "Validation that blocks empty letters and missing destinations",
    "Release confirmation naming the chosen star",
    "\"View my letters\" history tied to an anonymous device ID",
    "Animated constellation background",
    "REST API for stars and letters",
    "Accessible, keyboard-friendly interface",
  ],
  contributions:
    "I built Cosmic Letter end to end as a solo project. I wrote the PRD and RFC to scope the MVP, built the multi-step letter flow in Astro and TypeScript, and added a REST API for stars and letters, with an Express.js server for local development and Astro API routes for the Vercel deployment. Validation logic lives in a shared TypeScript package used by both sides and is covered by Vitest unit tests.",
  techStack: [
    { label: "Frontend", items: ["Astro", "TypeScript", "React.js", "Tailwind CSS", "Motion"] },
    { label: "Backend", items: ["Astro API Routes", "Express.js", "Node.js", "RESTful API"] },
    { label: "Shared Logic", items: ["npm Workspaces", "Shared TypeScript Package"] },
    { label: "Testing", items: ["Vitest"] },
    { label: "Planning", items: ["PRD", "RFC"] },
    { label: "Deployment", items: ["Vercel"] },
  ],
  repository: "https://github.com/alysayasmin/cosmic_letter",
  gallery: [
    { src: `${cosmicLetterDir}/Choose Destination Page.webp`, alt: "Choose a destination page listing stars and galaxies", width: 2000, height: 1449 },
    { src: `${cosmicLetterDir}/Write Letter Page.webp`, alt: "Write your letter page with a 500-character counter", width: 2000, height: 909 },
    { src: `${cosmicLetterDir}/Released Page.webp`, alt: "Released confirmation saying the letter is traveling to the Orion Nebula", width: 2000, height: 909 },
  ],
};

const teaDir = "/Project/TeA";

const tea: Project = {
  id: "tea",
  slug: "tea",
  title: "TeA",
  subtitle: "AI-Powered Teacher Assistant",
  description:
    "A learning platform for teachers and students with AI-generated learning materials, quizzes, class enrollment, and Tanya TeA, an AI assistant that answers questions based on class materials.",
  category: "Full Stack",
  technologies: ["React.js", "Express.js", "MongoDB", "Groq AI", "Redux Toolkit"],
  image: `${teaDir}/Student Dashboard.webp`,
  overview: [
    "TeA (Teacher Assistant) is a client-server education platform for teachers and students that I built between November and December 2026. It brings course management, learning materials, quizzes, and AI assistance together in one web app, with separate experiences for admins, teachers, and students.",
    "Teachers can generate a learning-material draft with Groq AI by entering a topic, grade, duration, difficulty, and extra instructions, then review and edit it before saving. Students join classes with a course code, read materials with a built-in text-to-speech reader, take quizzes that are scored on the server, and ask Tanya TeA, an AI assistant whose answers are restricted to the material they are studying.",
    "The Express REST API owns authentication, authorization, validation, and every third-party credential. It is documented with Swagger and covered by an integration test suite of 137 passing tests with over 96% statement coverage.",
  ],
  features: [
    "Role-based dashboards for admins, teachers, and students",
    "AI-generated learning materials with teacher review before saving",
    "Manual and AI-assisted quiz creation with server-side scoring",
    "Tanya TeA: AI Q&A restricted to class material, with chat history",
    "Text-to-speech reader with adjustable reading speed",
    "Course management and enrollment by course code",
    "Admin management of teacher accounts",
    "Email/password login and Google Sign-In",
    "Image and file uploads with Cloudinary",
    "Basic course analytics",
    "Swagger / OpenAPI documentation",
  ],
  contributions:
    "I developed TeA end to end, from the React and Redux Toolkit client to the Express REST API. I built the role-based authentication with JWT and Google Sign-In verified on the server, the Groq-powered material, quiz, and Q&A features, Cloudinary uploads, and the MongoDB data models. I also wrote the Jest and Supertest integration suite, documented the API with Swagger, and deployed the app.",
  techStack: [
    { label: "Frontend", items: ["React.js", "Vite", "Redux Toolkit", "React Router", "Tailwind CSS", "Axios"] },
    { label: "Backend", items: ["Node.js", "Express.js", "RESTful API"] },
    { label: "Database & ODM", items: ["MongoDB", "Mongoose"] },
    { label: "Authentication & Security", items: ["JWT", "bcryptjs", "Google Sign-In", "Helmet", "Rate Limiting", "Role-Based Access Control"] },
    { label: "AI Integration", items: ["Groq API"] },
    { label: "Media Management", items: ["Cloudinary", "Multer"] },
    { label: "Browser APIs", items: ["Web Speech API (Text-to-Speech)"] },
    { label: "Testing", items: ["Jest", "Supertest", "MongoDB Memory Server"] },
    { label: "Documentation", items: ["Swagger / OpenAPI"] },
    { label: "Deployment", items: ["Vercel"] },
  ],
  repository: "https://github.com/alysayasmin/TeA-TeacherAssistant",
  liveDemo: "https://tea-teacher-assistant.vercel.app/",
  gallery: [
    { src: `${teaDir}/Login Page.webp`, alt: "TeA login page with pixel-art illustrations", width: 2000, height: 1090 },
    { src: `${teaDir}/Tanya TeA Chat.webp`, alt: "Tanya TeA chat answering a student's question about Procreate material", width: 1555, height: 2000 },
    { src: `${teaDir}/Materi Pembelajaran.webp`, alt: "Learning material page with a text-to-speech reader", width: 1444, height: 2000 },
    { src: `${teaDir}/Admin Kelola Guru.webp`, alt: "Admin page for managing teacher accounts", width: 2000, height: 1090 },
  ],
};

export const projects: Project[] = [
  dolan,
  beryBox,
  misitama,
  potoPoto,
  cosmicLetter,
  tea,
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
