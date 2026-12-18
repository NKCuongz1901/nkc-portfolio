export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "techstack", label: "Tech Stack" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export const profile = {
  email: "cuong19012002@gmail.com",
  github: "https://github.com/NKCuongz1901",
  linkedin: "https://www.linkedin.com/in/nkhaccuong",
  facebook: "https://www.facebook.com/nkcuong1901/",
};

// Technical skills from the résumé and the owner's updates.
export const techStack = [
  { id: "frontend", title: "Frontend", description: "Interfaces with a little personality.", tools: ["React", "Next.js", "Redux Toolkit", "Redux Saga", "Zustand"] },
  { id: "languages", title: "Languages", description: "The foundations I think in.", tools: ["JavaScript", "TypeScript"] },
  { id: "mobile", title: "Mobile", description: "Small screens. Big possibilities.", tools: ["React Native"] },
  { id: "backend", title: "Backend", description: "The logic behind the experience.", tools: ["Express.js", "Fastify", "NestJS", "Ruby on Rails"] },
  { id: "databases", title: "Data & ORM", description: "A place for every piece of data.", tools: ["MongoDB", "PostgreSQL", "Prisma"] },
  { id: "cloud", title: "Cloud services", description: "From storage to serverless.", tools: ["AWS S3", "AWS EC2", "AWS Lambda", "Google Cloud Storage"] },
  { id: "tools", title: "Tools & delivery", description: "Build. Ship. Keep improving.", tools: ["Docker", "Fastlane", "CI/CD"] },
] as const;

export const workExperience = [
  {
    id: "egitech",
    company: "EGITECH CO., LTD",
    role: "Software Engineer",
    startDate: "2025-04",
    startLabel: "Apr 2025",
    endDate: null,
    endLabel: "Present",
    current: true,
    summary: "Building end-to-end features across web and mobile, from financial reconciliation to event management and AI-powered job discovery.",
    highlights: [
      "Built reconciliation workflows with Next.js and NestJS, including revenue confirmation and mismatch review. Designed Excel import/export APIs handling over 200,000 rows with batch processing and streaming.",
      "Delivered event listings, management and QR ticket check-in across web and mobile. Built Ruby on Rails APIs and integrated Airwallex payment flows.",
      "Upgraded the React Native app for Android’s 16 KB memory page requirements and built a native module for video recording and merging videos with background music.",
      "Developed an automated job discovery pipeline using Firecrawl and Gemini, combining web crawling, information extraction and matching opportunities to dancer profiles.",
    ],
    technologies: ["Next.js", "NestJS", "React Native", "Ruby on Rails", "PostgreSQL", "Prisma", "Gemini"],
  },
  {
    id: "vn-connections",
    company: "VN CONNECTIONS",
    role: "Part-time Frontend Engineer",
    startDate: "2026-04",
    startLabel: "Apr 2026",
    endDate: "2026-09",
    endLabel: "Sep 2026",
    current: false,
    summary: "Developed real-time communication experiences for Univini, focusing on live audio rooms and messaging.",
    highlights: [
      "Led frontend development of Talkroom, integrating Agora RTC for live audio and WebSocket for synchronized room state.",
      "Built interfaces for hosts, speakers and listeners, covering room lifecycle, microphone controls, speaker invitations and participant interactions.",
      "Developed messaging interfaces with instant delivery, conversation updates and synchronized chat states through WebSocket events.",
    ],
    technologies: ["Next.js", "SCSS", "Ant Design", "Socket.IO", "Agora"],
  },
];
