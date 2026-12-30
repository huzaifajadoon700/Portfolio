// All text shown on the site lives here. Edit this file to update the content.

export const profile = {
  firstName: "Huzaifa",
  lastName: "Jadoon",
  tagline:
    "I build REST APIs, dashboards and business web apps with Spring Boot, Vue.js, React and Node.js.",
  about:
    "I'm a full stack developer from Haripur, Pakistan, with a BS in Computer Science from COMSATS University Islamabad. I have worked on enterprise applications with Vue.js and Spring Boot, employed by Primehr and deputed to Huawei Technologies Pakistan. I build secure APIs, admin dashboards and payment integrations, and I fix bugs in existing apps.",
};

export const links = {
  email: "huzaifakhanjadoon80@gmail.com",
  github: "https://github.com/huzaifajadoon700",
  linkedin: "https://www.linkedin.com/in/hkjadoon",
  fiverr: "https://www.fiverr.com/sellers/huzaifakhan155",
};

export const skills = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "Docker", "Stripe", "n8n"],
  },
];

export const experience = [
  {
    role: "Mid-level Product Technology Assistant",
    company: "Primehr (deputed to Huawei Technologies Pakistan, Islamabad)",
    period: "Jul to Oct 2026",
    description:
      "Worked on enterprise applications with Vue.js frontends, Spring Boot backends and REST APIs, and worked with big data.",
  },
  {
    role: "Freelance Full Stack Developer",
    period: "Nov 2025 to Jun 2026",
  },
  {
    role: "Data Science Intern",
    company: "Arch Technologies",
    period: "Dec 2025 to Jan 2026",
    description: "Completed an 8-week internship and training program.",
  },
];

type FeaturedProject = {
  name: string;
  type: string;
  description: string;
  tech: string[];
  note: string;
  modules?: string[];
  image?: string; // optional screenshot, e.g. "/images/my-project.webp"
};

export const featuredProjects: FeaturedProject[] = [
  {
    name: "BusinessPulse",
    type: "Full-stack ERP system",
    description:
      "Sales, stock, invoices, accounting and payroll in one app, with a live dashboard and CSV and PDF reports.",
    tech: ["Spring Boot", "Vue 3", "PostgreSQL"],
    note: "Personal project, shown with sample data.",
    modules: [
      "Live dashboard",
      "Sales",
      "Stock",
      "Invoices",
      "Accounting",
      "Payroll",
      "CSV and PDF reports",
    ],
  },
  {
    name: "HRMS",
    type: "Hotel and restaurant management system",
    description:
      "An AI-powered system for hotels and restaurants, on web and mobile.",
    tech: ["MERN stack", "Flutter"],
    note: "Final year project, COMSATS University Islamabad.",
  },
];

// "label" is the small line above the project name.
// Change "Planned" to "Personal project" once a project is built.
export const moreProjects = [
  {
    label: "Team project at Huawei",
    name: "Uzums Dashboard",
    description:
      "A dashboard for a client project from Uzbekistan that was handled by Huawei in Pakistan. I worked on it as part of the Huawei team, with a Vue.js frontend, a Spring Boot backend and big data.",
    tech: ["Vue.js", "Spring Boot", "Big data"],
  },
  {
    label: "Debugging at Huawei",
    name: "Vision Dashboard",
    description:
      "An existing Huawei dashboard built with Vue.js and Spring Boot. I debugged reported problems, found what was causing them and fixed them in the code.",
    tech: ["Vue.js", "Spring Boot"],
  },
  {
    label: "Planned",
    name: "ProjectFlow",
    description:
      "A multi-user project management platform where teams create projects, assign tasks, manage deadlines and track progress. Includes Kanban boards, team collaboration, notifications, dashboards and role-based access control.",
    tech: ["Spring Boot", "Vue.js", "PostgreSQL", "JWT"],
  },
  {
    label: "Planned",
    name: "NetPulse",
    description:
      "A network monitoring and analytics platform that visualizes performance metrics, monitors service availability, tracks network KPIs and generates performance reports through interactive dashboards.",
    tech: ["Java", "Spring Boot", "Vue.js", "PostgreSQL"],
  },
];

export const education = [
  {
    label: "Education",
    title: "BS Computer Science",
    place: "COMSATS University Islamabad",
    year: "2025",
  },
  {
    label: "Certificate",
    title: "Data Science Internship and Training Program",
    place: "Arch Technologies",
    year: "2026",
  },
];
