// Add real URLs and screenshot paths only when they are available.
// Screenshots: put images in src/assets/projects/ and import or reference them here.
export const projects = [
  {
    id: "neu-library-visitors-log",
    title: "NEU Library Visitors Log",
    shortDescription:
      "An individual academic project, handled from UI/UX design to deployment.",
    description:
      "NEU Library Visitors Log is an individual academic project. I independently handled every stage of development, from UI/UX design and frontend development to backend functionality, database integration, testing, and deployment.",
    type: "Individual academic project",
    role: "Solo Developer",
    featured: true,
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "Supabase", "Vercel"],
    contributions: [
      "UI/UX design",
      "Frontend development",
      "Backend functionality",
      "Database integration",
      "Testing",
      "Deployment",
    ],
    github: "https://github.com/ThyroneAsuncion/NEU-Library-Visitors-Log",
    liveDemo: "https://neu-library-visitors-log-system.vercel.app/",
    screenshots: ["/screenshots/NEULIB 1.png", "/screenshots/NEULIB 2.png"],
  },
  {
    id: "pcgo",
    title: "PCGO (PC eCommerce)",
    shortDescription:
      "A group academic project for a PC eCommerce platform, led by me as Project Leader.",
    description:
      "PCGO is a PC eCommerce group academic project. As Project Leader, I led the team and was broadly involved across the project's development.",
    type: "Group academic project",
    role: "Project Leader",
    featured: false,
    technologies: ["HTML", "CSS", "PHP", "XAMPP"],
    contributions: [
      "Project leadership",
      "UI/UX design",
      "Frontend and backend development",
      "Product management",
      "Cart and checkout functionality",
      "Database operations",
      "Authentication",
      "Testing",
    ],
    github: "",
    liveDemo: "",
    screenshots: ["/screenshots/PCGO 1.png", "/screenshots/PCGO 2.png", "/screenshots/PCGO 3.png", "/screenshots/PCGO 4.png", "/screenshots/PCGO 5.png"],
  },
  {
    id: "ulaf",
    title: "University Lost and Found App (ULAF)",
    shortDescription:
      "A group academic project: a Lost and Found mobile app built with Flutter and Firebase.",
    description:
      "University Lost and Found App (ULAF) is a group academic project built with Flutter, Dart, and Firebase.",
    type: "Group academic project",
    role: "Team Member",
    featured: false,
    technologies: ["Flutter", "Dart", "Firebase"],
    contributions: [
      "UI/UX design",
      "Flutter frontend development",
      "Firebase integration",
      "Authentication",
      "Database management",
      "Testing and debugging",
      "Documentation",
      "Project planning",
    ],
    github: "https://github.com/ThyroneAsuncion/lost_and_found",
    liveDemo: "",
    screenshots: ["/screenshots/ULAF 1.jpg", "/screenshots/ULAF 2.jpg", "/screenshots/ULAF 3.jpg", "/screenshots/ULAF 4.jpg", "/screenshots/ULAF 5.jpg"],
  },
  {
    id: "utilities-duo",
    title: "Utilities Tool",
    shortDescription:
      "A group academic project built with Python and SQLite.",
    description:
      "Utilities Tool is a group academic project built with Python and SQLite.",
    type: "Group academic project",
    role: "Team Member",
    featured: false,
    technologies: ["Python", "SQLite"],
    contributions: [
      "Python programming",
      "API-related development and integration",
      "SQLite database work",
      "UI development",
      "Testing and debugging",
      "Documentation",
    ],
    github: "https://github.com/JoshSingson/utilities-tool-project",
    liveDemo: "",
    screenshots: ["/screenshots/Utilities 1.png", "/screenshots/Utilities 2.png", "/screenshots/Utilities 3.png", "/screenshots/Utilities 4.png", "/screenshots/Utilities 5.png"],
  },
  {
    id: "sales-management-system",
    title: "Sales Management System",
    shortDescription:
      "A group academic project built with React.js and Supabase, where I implemented authentication.",
    description:
      "Sales Management System is a group academic project built with React.js, Supabase, and Vercel. I was responsible for implementing authentication and related work.",
    type: "Group academic project",
    role: "Authentication",
    featured: false,
    technologies: ["React.js", "Supabase", "Vercel"],
    contributions: ["Authentication implementation and related work"],
    github: "https://github.com/AldroNathanielAltar/SalesManagementSystem",
    liveDemo: "",
    screenshots: ["/screenshots/SMS 1.png"],
  },
];
