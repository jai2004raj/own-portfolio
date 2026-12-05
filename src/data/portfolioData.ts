import { ProjectItem, SkillCategory, EducationItem, ActivityItem } from '../types';

export const PERSONAL_INFO = {
  name: "JAIRAJ A",
  role: "Full-Stack Developer & MCA Scholar",
  location: "Bengaluru, India",
  email: "jairajjuly@gmail.com",
  phone: "+91 9901864984",
  whatsapp: "https://wa.me/919901864984",
  github: "https://github.com/jai2004raj",
  linkedin: "https://www.linkedin.com/in/jairaj-a-29554a343/",
  instagram: "https://www.instagram.com/jairaj_4507/",
  summary: "Driven Master of Computer Applications (MCA) scholar with a robust technical foundation in full-stack development, database architecture, and cloud platforms. Proven track record of spearheading collaborative development teams to high-pressure finals and top-20 standings in competitive 24-hour and multi-day international hackathons. Combines disciplined problem-solving and clean coding standards to engineer reliable, scalable software solutions.",
  status: "Open for Internships & Full-Stack Developer Roles",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "C", iconName: "Code2", levelDescription: "Core systems & structured programming" },
      { name: "Java", iconName: "Coffee", levelDescription: "Object-oriented architecture & data structures" },
      { name: "Python", iconName: "Terminal", levelDescription: "Scripting, problem solving & backend logic" },
      { name: "JavaScript", iconName: "FileCode", levelDescription: "ES6+, asynchronous programming & full-stack logic" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", iconName: "Globe", levelDescription: "Semantic structuring & web standards" },
      { name: "CSS", iconName: "Palette", levelDescription: "Modern styling, flexbox & grid layouts" },
      { name: "Bootstrap", iconName: "Layout", levelDescription: "Rapid responsive UI component styling" },
      { name: "React.js", iconName: "Atom", levelDescription: "Component-driven interfaces & hooks" },
      { name: "Responsive UI Design", iconName: "Smartphone", levelDescription: "Adaptive cross-device user interfaces" },
    ],
  },
  {
    title: "Backend & Runtimes",
    skills: [
      { name: "Node.js", iconName: "Server", levelDescription: "Scalable backend services & event-driven APIs" },
      { name: "Express.js", iconName: "Cpu", levelDescription: "RESTful routing & server-side middleware" },
      { name: "RESTful Web Services", iconName: "Network", levelDescription: "Structured API design & backend integration" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", iconName: "Database", levelDescription: "Relational Schema Design, indexing & SQL queries" },
      { name: "MongoDB", iconName: "HardDrive", levelDescription: "NoSQL Document Store, schemas & aggregation" },
    ],
  },
  {
    title: "Tools & Cloud",
    skills: [
      { name: "GitHub", iconName: "GitBranch", levelDescription: "Version control, collaboration & repositories" },
      { name: "Microsoft Azure", iconName: "Cloud", levelDescription: "Cloud platforms & application services" },
      { name: "Vercel", iconName: "Rocket", levelDescription: "Frontend & serverless full-stack deployment" },
      { name: "Eclipse IDE", iconName: "Binary", levelDescription: "Java IDE & enterprise development" },
    ],
  },
  {
    title: "Core Competencies",
    skills: [
      { name: "Problem Solving & Analytical Thinking", iconName: "Brain", levelDescription: "Disciplined debugging & algorithmic reasoning" },
      { name: "Agile Team Leadership & Coordination", iconName: "Users", levelDescription: "Cross-functional sprint & hackathon leadership" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "neural-nexus",
    title: "NeuralNexus",
    subtitle: "Team Leader & Full-Stack Developer • Gateways 2026 Finalist",
    category: "Full-Stack Project",
    categoryBadge: "Gateways 2026 Finalist",
    description: "Architected and led the development of NeuralNexus during the Gateways 2026 International 24-Hour Shift Hackathon organized by Christ University (Sept 30 – Oct 1, 2026). Directed end-to-end full-stack integration and sprint management under rigorous timelines, steering the team from conceptual prototyping straight into the grand final round of the competition.",
    technologies: ["Full-Stack Integration", "RESTful Web Services", "Sprint Management", "Rapid Prototyping"],
    features: [
      "Architected end-to-end full-stack integration during a 24-hour international shift hackathon",
      "Led sprint management and cross-member coordination under rigorous timelines",
      "Guided the build from conceptual prototyping straight into the grand final round at Christ University"
    ],
    githubUrl: "https://github.com/jai2004raj/NeuralNexus",
    abstractVisualType: "neuralnexus",
  },
  {
    id: "flexfit-studio",
    title: "FlexFit Studio",
    subtitle: "Team Leader & Core Architect • i12 HR Drive Hackathon Top-20",
    category: "Full-Stack Project",
    categoryBadge: "Top-20 Finish (Hybrid)",
    description: "Spearheaded the development and deployment of FlexFit Studio for the prestigious i12 HR Drive Hackathon held in hybrid mode from August 1 to August 15, 2026. Directed cross-functional team coordination, feature workflow design, and responsive interface delivery, securing a top-20 ranking among competitive participating project teams.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "tRPC", "Prisma", "SQLite"],
    features: [
      "Directed cross-functional team coordination across the 15-day i12 HR Drive Hackathon",
      "Designed end-to-end feature workflows and responsive interface delivery",
      "Secured a Top-20 ranking among competitive participating project teams",
      "Dynamic class scheduling, membership lifecycle, waitlists, and studio operations"
    ],
    githubUrl: "https://github.com/jai2004raj/flexfit-studio",
    abstractVisualType: "flexfit",
  },
  {
    id: "aegis-shield",
    title: "Aegis Shield",
    subtitle: "Solo Developer • Security-Oriented Software Utility",
    category: "Full-Stack Project",
    categoryBadge: "Security & Access Control",
    description: "Engineered an end-to-end security-oriented software utility designed to reinforce user protection and streamlined access control. Implemented structured backend routines, secure data handling, and an intuitive user interface to optimize performance, reliable error logging, and cross-platform compatibility across modern desktop environments.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Recharts"],
    features: [
      "Streamlined multi-role JWT access control and reinforced user protection",
      "Structured backend routines, secure data handling, and reliable error logging",
      "Intuitive user interface optimized for performance and cross-platform desktop compatibility",
      "Automated workforce allocation, attendance tracking, and operational analytics"
    ],
    githubUrl: "https://github.com/jai2004raj/Aegis-sheild",
    abstractVisualType: "aegis",
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Dayananda Sagar College of Arts, Science and Commerce",
    period: "2025 – 2027",
    grade: "CGPA: 8.0 / 10.0",
    status: "Currently Pursuing",
    description: "Postgraduate focus on Full-Stack Development, Database Architecture, Software Engineering, and Cloud Platforms.",
  },
  {
    degree: "Bachelor of Science (B.Sc. in Computer Science & Electronics)",
    institution: "The Oxford College of Science",
    period: "2022 – 2025",
    grade: "CGPA: 7.71 / 10.0",
    status: "Completed",
    description: "Graduated with strong foundations in Object-Oriented Programming (Java, C), Data Structures, Database Systems, and Electronics.",
  }
];

export const ACTIVITIES_DATA: ActivityItem[] = [
  {
    title: "Finalist (Team Lead) — Gateways 2026",
    event: "Christ University 24-Hour International Hackathon",
    date: "Sept 30 – Oct 1, 2026",
    location: "Christ University",
    description: "Led project execution for NeuralNexus under an intensive 24-hour sprint to qualify for the tournament grand finals.",
    category: "Hackathon Finalist",
    tags: ["Team Lead", "24-Hour Sprint", "NeuralNexus", "International Hackathon"]
  },
  {
    title: "Top-20 Finish (Team Lead) — i12 HR Drive Hackathon 2026",
    event: "i12 HR Drive Hackathon (Hybrid)",
    date: "Aug 1 – Aug 15, 2026",
    location: "Hybrid Mode",
    description: "Advanced through multiple competitive rounds to finish in the Top 20 teams while leading the architecture and delivery of FlexFit Studio.",
    category: "Top-20 Finish",
    tags: ["Team Lead", "Core Architect", "FlexFit Studio", "Hybrid Competition"]
  }
];
