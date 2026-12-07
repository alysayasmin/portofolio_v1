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

export const projects: Project[] = [
  dolan,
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
