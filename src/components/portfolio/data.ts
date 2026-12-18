export const ROLES = [
  "Full-Stack Developer",
  "Software Engineer",
  "AI/ML Enthusiast",
  "Problem Solver",
];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "profiles", label: "Profiles" },
  { id: "contact", label: "Contact" },
];

export const SKILL_CATEGORIES = [
  {
    name: "Frontend",
    color: "#D4A359",
    items: ["React", "Next.js", "JavaScript", "CSS"],
  },
  {
    name: "Backend",
    color: "#E05A47",
    items: ["Node.js", "Java", "SpringBoot", "FastAPI"],
  },
  {
    name: "Database",
    color: "#A39E93",
    items: ["SQL", "MongoDB"],
  },
  {
    name: "Cloud & Tools",
    color: "#D4A359",
    items: ["AWS", "GCP", "Git"],
  },
];

export type Project = {
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  github?: string;
  live?: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    title: "Collaborative Task Manager",
    description:
      "A full-stack collaborative workspace platform for managing projects, Kanban tasks, team assignments, real-time updates, and project progress.",
    longDescription:
      "Role-based task management platform with JWT authentication, workspace-level authorization, Kanban boards, task assignment, comments, audit history, direct messaging, project reports, optimistic locking, real-time collaboration using WebSocket/STOMP and Redis, and Docker-based deployment.",
    tags: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "Docker",
      "JWT",
      "WebSocket",
      "REST API",
    ],
    github: "https://github.com/bhanuprakashpeddi-1432/Collaborative-Task-Manager",
    featured: true,
  },
  {
    title: "Grievance Management System",
    description:
      "A comprehensive MERN stack application for managing and tracking grievances with real-time notifications, user authentication, and admin dashboard for efficient complaint resolution.",
    longDescription:
      "Full-featured platform with JWT authentication, role-based access (admin/user), real-time updates via Socket.io, status tracking, file attachments, email notifications, and an analytics dashboard for administrators.",
    tags: ["React", "Node.js", "MongoDB", "Express", "JWT", "Material-UI", "Socket.io", "REST API"],
    github: "https://github.com/bhanuprakashpeddi-1432/grievance-management-system",
  },
  {
    title: "Portfolio Website",
    description:
      "My portfolio brings together projects, skills, certifications, and contact information.",
    tags: ["React", "TypeScript", "TanStack Start", "Framer Motion", "Tailwind CSS"],
    github: "https://github.com/bhanuprakashpeddi-1432/tech-portfolio",
    live: "https://www.bhanuprakashpeddi.dev/",
  },
  {
    title: "Smart Inventory Management System",
    description:
      "Inventory dashboard with charts, real-time stock tracking, and modern UI components built with React + TypeScript.",
    tags: ["React", "TypeScript", "Shadcn/ui", "Chart.js", "Tailwind CSS"],
    github: "https://github.com/bhanuprakashpeddi-1432/Inventory_Management",
  },
  {
    title: "Online Course Management System",
    description:
      "End-to-end course platform with secure auth, enrollment, and admin tools — Spring Boot backend + React frontend.",
    tags: ["Spring Boot", "React", "MySQL", "JWT", "Bootstrap"],
    github: "https://github.com/bhanuprakashpeddi-1432/OnlineCourseManagement_System",
  },
  {
    title: "SaaS Landing Page Frontend",
    description:
      "Polished SaaS landing page with animations, modern sections, and responsive design.",
    tags: ["React", "Next.js", "Framer Motion", "CSS3"],
    github: "https://github.com/bhanuprakashpeddi-1432/SaaS_landing_page",
    live: "https://saas-landing-page-gamma-virid.vercel.app",
  },
  {
    title: "WebRTC Real-Time Object Detection",
    description:
      "Real-time object detection over WebRTC streams using YOLO + ONNX Runtime with WASM acceleration, containerized with Docker.",
    tags: ["WebRTC", "ONNX Runtime", "Docker", "WASM", "Python", "YOLO"],
    github: "https://github.com/bhanuprakashpeddi-1432/Object_detection_WebRTC",
  },
  {
    title: "Udyam Registration Form Clone",
    description:
      "Pixel-perfect clone of the Udyam registration flow with multi-step form validation and Postgres persistence.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Python"],
    github: "https://github.com/bhanuprakashpeddi-1432/UdhyamRegistration_Clone",
    live: "https://udhyam-registration-clone.vercel.app",
  },
  {
    title: "AgentSync",
    description:
      "Archive AI agent conversations and checkpoints, remove sensitive data, and transfer sessions between environments.",
    tags: ["TypeScript"],
    github: "https://github.com/bhanuprakashpeddi-1432/AgentSync",
  },
  {
    title: "RescueAI",
    description:
      "Coordinate disaster response and track resources through a real-time dashboard for emergency teams.",
    tags: ["JavaScript"],
    github: "https://github.com/bhanuprakashpeddi-1432/RescueAI",
  },
  {
    title: "Serverless AWS E-Commerce",
    description: "Deploy an online store with AWS SAM templates and DynamoDB tables.",
    tags: ["JavaScript", "AWS SAM", "DynamoDB"],
    github: "https://github.com/bhanuprakashpeddi-1432/serverless-AWS-Ecommerce",
  },
  {
    title: "AI Document Search",
    description:
      "Ask questions about documents and retrieve relevant passages with this HackRX project.",
    tags: ["Python", "HackRX"],
    github: "https://github.com/bhanuprakashpeddi-1432/AI_Document_Search",
  },
  {
    title: "Room Booking API",
    description: "Manage meeting room reservations and handle simultaneous booking requests.",
    tags: ["TypeScript", "GraphQL", "Prisma", "PostgreSQL"],
    github: "https://github.com/bhanuprakashpeddi-1432/BookingID_GraphiQL",
  },
  {
    title: "ConferenceHub",
    description:
      "Authors submit papers and track reviews while organizers assign reviewers and schedule sessions.",
    tags: ["JavaScript", "React", "Express", "SQLite"],
    github: "https://github.com/bhanuprakashpeddi-1432/conference-paper-portal",
  },
  {
    title: "Gmail to Google Sheets",
    description:
      "Log unread Gmail messages in a spreadsheet, convert HTML to text, and skip duplicate entries.",
    tags: ["Python", "OAuth 2.0", "Google Sheets"],
    github: "https://github.com/bhanuprakashpeddi-1432/GmailsToSheets",
  },
  {
    title: "ResumeBano",
    description:
      "Match résumés to job requirements and explain how each candidate’s skills fit the role.",
    tags: ["Java", "Spring Boot"],
    github: "https://github.com/bhanuprakashpeddi-1432/ResumeBano",
  },
  {
    title: "HR & IT Helpdesk Agent",
    description:
      "Answer questions about leave and account access and create mock support tickets for fictional employees.",
    tags: ["Python"],
    github: "https://github.com/bhanuprakashpeddi-1432/HR-IT-HelpDesk-Agent",
  },
  {
    title: "Minimi Agent",
    description:
      "Track changes in conversational memory over time and check research findings against web sources.",
    tags: ["TypeScript"],
    github: "https://github.com/bhanuprakashpeddi-1432/minimi_agent",
  },
  {
    title: "AI Code Assistant",
    description:
      "Explain code, find bugs, translate between programming languages, and suggest optimizations.",
    tags: ["JavaScript"],
    github: "https://github.com/bhanuprakashpeddi-1432/AI_Assistant",
  },
  {
    title: "Election Assistant",
    description:
      "Help voters in India navigate registration and election questions with a Gemini-powered assistant.",
    tags: ["JavaScript", "React", "Node.js", "Gemini"],
    github: "https://github.com/bhanuprakashpeddi-1432/AI_Assistant-for-Election",
  },
  {
    title: "Airtable Form Builder",
    description:
      "Build forms with conditional fields and sync responses with Airtable through webhooks.",
    tags: ["JavaScript", "MERN", "OAuth", "Airtable"],
    github: "https://github.com/bhanuprakashpeddi-1432/bustbrainlabs_assignment",
  },
  {
    title: "Library Management System",
    description: "A library management application with a React interface and a NestJS backend.",
    tags: ["TypeScript", "React", "NestJS", "PostgreSQL"],
    github: "https://github.com/bhanuprakashpeddi-1432/ONI_assignment",
  },
  {
    title: "Roxiler Store Ratings",
    description:
      "Customers rate stores from one to five stars. Owners view analytics and administrators manage the platform.",
    tags: ["JavaScript", "React", "Express", "PostgreSQL"],
    github: "https://github.com/bhanuprakashpeddi-1432/roxiler_challenge",
  },
  {
    title: "Trams User Service",
    description:
      "Manage user identities for a microservices backend with Spring Boot and PostgreSQL.",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    github: "https://github.com/bhanuprakashpeddi-1432/Trams-assignment",
  },
  {
    title: "Sweety",
    description: "A blood glucose tracker built for the Kenpath challenge.",
    tags: ["JavaScript"],
    github: "https://github.com/bhanuprakashpeddi-1432/Sweety-Blood-Glucose-Tracker-",
  },
  {
    title: "Work Together",
    description: "A shared workspace for teams to collaborate in real time.",
    tags: ["JavaScript"],
    github: "https://github.com/bhanuprakashpeddi-1432/Work-Together",
  },
  {
    title: "FemFlare",
    description: "An event management system built in Java.",
    tags: ["Java"],
    github: "https://github.com/bhanuprakashpeddi-1432/femflare",
  },
  {
    title: "AWS Step Functions",
    description: "Build, test, and deploy state machines from VS Code using Workflow Studio.",
    tags: ["AWS", "Step Functions"],
    github: "https://github.com/bhanuprakashpeddi-1432/AWS-stepfunctions",
  },
  {
    title: "Product Ratings & Reviews",
    description:
      "A full-stack product review system with a React frontend for ratings and feedback.",
    tags: ["JavaScript", "React"],
    github: "https://github.com/bhanuprakashpeddi-1432/ratings_and_review_system",
  },
  {
    title: "Justadmin Dashboard",
    description:
      "A recreation of the Justadmin financial dashboard for the Acorn Globus assignment.",
    tags: ["JavaScript"],
    github: "https://github.com/bhanuprakashpeddi-1432/AcronGlobus-Assignment",
  },
  {
    title: "Pulse",
    description: "A React frontend built with Vite and animated with Framer Motion.",
    tags: ["JavaScript", "React", "Vite", "Framer Motion"],
    github: "https://github.com/bhanuprakashpeddi-1432/Pulse_",
    live: "https://pulse-snowy-nine.vercel.app/",
  },
  {
    title: "Inventory Management Frontend",
    description: "A standalone JavaScript frontend for the inventory management system.",
    tags: ["JavaScript"],
    github: "https://github.com/bhanuprakashpeddi-1432/InventoryManagementSystem_Frontend",
  },
  {
    title: "DRT Log Monitoring",
    description: "A JavaScript project for monitoring DRT logs.",
    tags: ["JavaScript"],
    github: "https://github.com/bhanuprakashpeddi-1432/DRT-Log-Monitoring",
  },
  {
    title: "PlacementIQ",
    description: "A TypeScript project currently in development.",
    tags: ["TypeScript"],
    github: "https://github.com/bhanuprakashpeddi-1432/PlacementIQ",
  },
  {
    title: "Postman Challenge",
    description: "Documentation and resources for participants in the Postman Challenge.",
    tags: ["Postman"],
    github: "https://github.com/bhanuprakashpeddi-1432/Postman-Challenge",
    live: "https://gssoc24.github.io/Postman-Challenge/",
  },
  {
    title: "NeetCode Submissions",
    description: "My Java solutions to NeetCode problems.",
    tags: ["Java", "Algorithms"],
    github: "https://github.com/bhanuprakashpeddi-1432/neetcode-submissions",
  },
  {
    title: "Practice Codes",
    description: "Java practice exercises and programming examples.",
    tags: ["Java"],
    github: "https://github.com/bhanuprakashpeddi-1432/PracticeCodes",
  },
  {
    title: "GitHub Profile",
    description: "The README displayed on my GitHub profile.",
    tags: ["Markdown"],
    github: "https://github.com/bhanuprakashpeddi-1432/bhanuprakashpeddi-1432",
  },
];

export type Cert = {
  title: string;
  org: string;
  year?: string;
  status: "Completed" | "In Progress";
  tags?: string[];
  link?: string;
};

export const CERTIFICATIONS: Cert[] = [
  {
    title: "React.js — The FullStack Open",
    org: "University of Helsinki",
    year: "2023",
    status: "Completed",
    tags: ["React", "Node.js", "MongoDB", "GraphQL"],
    link: "https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/731246ccd69114e233d3fda619081b00",
  },
  {
    title: "RedHat Certified Application Developer",
    org: "Red Hat",
    year: "2024",
    status: "Completed",
    tags: ["Java", "Microservices", "OpenShift"],
    link: "https://www.credly.com/badges/533e7633-190e-43bd-9b55-aa9cac2a35d7/public_url",
  },
  {
    title: "MongoDB Developer",
    org: "MongoDB University",
    year: "2025",
    status: "Completed",
    tags: ["MongoDB", "NoSQL", "Aggregation"],
    link: "https://www.credly.com/badges/1b023772-14a1-4301-992b-848c1c841b5f/linked_in_profile",
  },
  {
    title: "Full Stack Web Development",
    org: "Coursera",
    year: "2023",
    status: "Completed",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
  },
];

export const CODING_PROFILES = [
  {
    name: "LeetCode",
    color: "#FFA116",
    description: "Sharpening algorithms & data structures with daily problem solving.",
    url: "https://leetcode.com/u/bhanu_praksash_peddi/",
  },
  {
    name: "HackerRank",
    color: "#2EC866",
    description: "Building expertise across problem-solving and language domains.",
    url: "https://www.hackerrank.com/profile/h22000309391",
  },
  {
    name: "CodeChef",
    color: "#864214",
    description: "Competitive programming and contest participation.",
    url: "https://www.codechef.com/users/klu_2200030939",
  },
];
