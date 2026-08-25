export type ProgramLevel = "Beginner" | "Intermediate" | "Advanced";

export type Program = {
  slug: string;
  title: string;
  description: string;
  level: ProgramLevel;
  format: string;
  duration: string;
  color: "lime" | "coral" | "blue";
  icon: "code" | "spark" | "layers";
  overview: string;
  audience: string[];
  outcomes: string[];
  modules: { title: string; description: string }[];
  projects: string[];
};

export const programs: Program[] = [
  {
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development",
    description:
      "Modern web development covering HTML5, Tailwind CSS, JavaScript, React.js, Node.js, Express, MongoDB, REST APIs, Git/GitHub and cloud deployment.",
    level: "Intermediate",
    format: "Build-along projects",
    duration: "12 weeks",
    color: "lime",
    icon: "code",
    overview:
      "A hands-on route for developers ready to build complete web applications from frontend to backend.",
    audience: [
      "Students who want to build complete web projects",
      "Freshers strengthening their development foundations",
      "Young developers ready to work across the stack",
    ],
    outcomes: [
      "Master HTML5 semantic markup and responsive design",
      "Build interactive interfaces with React.js",
      "Create robust backend APIs with Node.js and Express",
      "Work with MongoDB and database design",
      "Design and implement REST APIs",
      "Deploy applications to cloud platforms",
    ],
    modules: [
      {
        title: "Frontend Foundations",
        description:
          "HTML5, CSS/Tailwind, JavaScript ES6+ and responsive design principles.",
      },
      {
        title: "React.js Development",
        description:
          "Components, hooks, state management and building interactive UIs.",
      },
      {
        title: "Backend with Node.js & Express",
        description:
          "Server architecture, routing, middleware and application structure.",
      },
      {
        title: "Databases and APIs",
        description:
          "MongoDB design, data modeling and building RESTful APIs.",
      },
      {
        title: "Deployment & Git",
        description:
          "Version control with Git/GitHub and deploying to production.",
      },
    ],
    projects: [
      "A complete full-stack web application",
      "A documented REST API with database integration",
      "A deployed project demonstrating end-to-end development",
    ],
  },
  {
    slug: "ai-python-development",
    title: "AI & Python Development",
    description:
      "Python programming, data processing, machine learning fundamentals, Streamlit application development and AI/API integration.",
    level: "Intermediate",
    format: "Projects + guided labs",
    duration: "10 weeks",
    color: "coral",
    icon: "spark",
    overview:
      "A practical path into Python and AI for builders who want to move from concepts to working applications.",
    audience: [
      "Students building confidence with Python",
      "Developers exploring AI and machine learning",
      "Young builders ready for data-driven projects",
    ],
    outcomes: [
      "Write clean, well-structured Python code",
      "Process and analyze data with Python libraries",
      "Understand machine learning fundamentals",
      "Build applications with Streamlit",
      "Integrate AI/ML models into applications",
      "Deploy Python applications",
    ],
    modules: [
      {
        title: "Python Fundamentals",
        description:
          "Core Python syntax, data structures, functions and clean coding practices.",
      },
      {
        title: "Data Processing",
        description:
          "Work with NumPy, Pandas and preparing data for analysis.",
      },
      {
        title: "Machine Learning Basics",
        description:
          "Supervised learning, model evaluation and practical ML workflows.",
      },
      {
        title: "Building with Streamlit",
        description:
          "Create interactive data applications without complex frontend frameworks.",
      },
      {
        title: "AI Integration",
        description:
          "Connect APIs, integrate ML models and deploy applications.",
      },
    ],
    projects: [
      "A Python data processing project",
      "A machine learning model with evaluation metrics",
      "A Streamlit application demonstrating AI/ML integration",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design & Digital Product Prototyping",
    description:
      "Figma, UI design systems, wireframing, user flows, mobile/web UI patterns and interactive prototypes.",
    level: "Beginner",
    format: "Design projects + case studies",
    duration: "8 weeks",
    color: "blue",
    icon: "layers",
    overview:
      "A practical introduction to UI/UX design for builders who want to create thoughtful digital experiences.",
    audience: [
      "Students interested in design and user experience",
      "Developers wanting to understand design thinking",
      "Young creators building digital products",
    ],
    outcomes: [
      "Master Figma and modern design tools",
      "Understand design systems and component libraries",
      "Create effective wireframes and user flows",
      "Design responsive mobile and web interfaces",
      "Build interactive prototypes",
      "Communicate design decisions",
    ],
    modules: [
      {
        title: "Design Fundamentals",
        description:
          "Color theory, typography, spacing and design principles.",
      },
      {
        title: "Figma Mastery",
        description:
          "Tools, components, libraries and collaborative design workflows.",
      },
      {
        title: "User Research & Flows",
        description:
          "Understanding users, wireframing and mapping user journeys.",
      },
      {
        title: "UI Patterns & Systems",
        description:
          "Design systems, component patterns for mobile and web.",
      },
      {
        title: "Interactive Prototyping",
        description:
          "Bringing designs to life with prototypes and animations.",
      },
    ],
    projects: [
      "A complete UI design system with components",
      "An interactive prototype demonstrating user flows",
      "A mobile and web design case study",
    ],
  },
];

export function getProgram(slug: string) {
  return programs.find((program) => program.slug === slug);
}
