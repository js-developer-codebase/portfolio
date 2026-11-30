// Types for skills
export interface Skill {
  name: string;
  description?: string;
}

export interface SkillCategory {
  category: string;
  items: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    category: "Frontend",
    items: [
      {
        name: "HTML",
        description: "Semantic page structure and accessible markup",
      },
      {
        name: "CSS",
        description: "Layout, responsive design, and visual styling",
      },
      {
        name: "JavaScript",
        description: "Core language for web applications and interactive interfaces",
      },
      {
        name: "jQuery",
        description: "DOM manipulation, event handling, and AJAX utilities",
      },
      {
        name: "TypeScript",
        description: "Typed JavaScript for scalable, maintainable frontend code",
      },
      {
        name: "Bootstrap",
        description: "Responsive grid system and pre-built UI components",
      },
      {
        name: "Tailwind CSS",
        description: "Utility-first styling for consistent, responsive layouts",
      },
      {
        name: "React",
        description: "Component-based user interfaces and single-page applications",
      },
      {
        name: "Vite",
        description: "Fast frontend build tool and development server",
      },
      {
        name: "Vue",
        description: "Progressive JavaScript framework for reactive user interfaces",
      },
      {
        name: "Next.js",
        description: "Full-stack React framework with SSR, routing, and performance optimization",
      },
      {
        name: "Redux",
        description: "Predictable state management for complex React applications",
      },
      {
        name: "Zustand",
        description: "Lightweight, scalable state management for React",
      },
      {
        name: "Zod",
        description: "TypeScript-first schema declaration and runtime validation",
      },
      {
        name: "D3.js",
        description: "Custom, data-driven SVG and interactive visualizations",
      },
      {
        name: "Chart.js",
        description: "Responsive charts and dashboards for web analytics",
      },
      {
        name: "Figma",
        description: "UI/UX design, prototyping, and design-to-code collaboration",
      },
    ],
  },
  {
    category: "Backend",
    items: [
      {
        name: "Node.js",
        description: "Server-side JavaScript runtime for scalable APIs and backend services",
      },
      {
        name: "Express.js",
        description: "Lightweight Node.js web framework for RESTful APIs and middleware",
      },
      {
        name: "NestJS",
        description: "Modular, TypeScript-first Node.js framework for structured server architectures",
      },
      {
        name: ".NET",
        description: "Cross-platform framework for building high-performance APIs and enterprise backends",
      },
      {
        name: "Spring Boot",
        description: "Java framework for production-ready microservices and backend applications",
      },
      {
        name: "Electron.js",
        description: "Building cross-platform desktop applications with web technologies and Node.js",
      },
      {
        name: "Tauri",
        description: "Lightweight, secure desktop applications powered by Rust and web frontends",
      },
      {
        name: "MongoDB",
        description: "Document-oriented NoSQL database for flexible, scalable data storage",
      },
      {
        name: "MySQL",
        description: "Relational database design, querying, and administration",
      },
      {
        name: "PostgreSQL",
        description: "Advanced relational database development, indexing, and data management",
      },
      {
        name: "Prisma",
        description: "Next-generation type-safe ORM and schema migration toolkit",
      },
      {
        name: "TypeORM",
        description: "TypeScript ORM supporting Active Record and Data Mapper patterns",
      },
      {
        name: "Mongoose",
        description: "Schema-based object modeling and validation for MongoDB in Node.js",
      },
      {
        name: "TensorFlow",
        description: "Machine learning and deep learning model development and inference",
      },
      {
        name: "Solr",
        description: "Enterprise full-text search, indexing, and faceted search platform",
      },
      {
        name: "JWT",
        description: "Stateless token-based authentication and secure session authorization",
      },
      {
        name: "Nginx",
        description: "Reverse proxy, load balancing, SSL termination, and web server configuration",
      },
    ],
  },
  {
    category: "DevOps",
    items: [
      {
        name: "Git",
        description: "Distributed version control, branching strategies, and history management",
      },
      {
        name: "GitHub",
        description: "Code hosting, pull requests, code reviews, and repository automation",
      },
      {
        name: "GitLab",
        description: "End-to-end DevOps platform for source control and integrated pipelines",
      },
      {
        name: "CI/CD",
        description: "Automated testing, build pipelines, and continuous deployment workflows",
      },
      {
        name: "Docker",
        description: "Containerizing applications for consistent development and production environments",
      },
      {
        name: "Kubernetes",
        description: "Container orchestration, scaling, and automated workload management",
      },
      {
        name: "Jenkins",
        description: "Self-hosted automation server for building, testing, and deploying software",
      },
      {
        name: "Grafana",
        description: "Metrics visualization, dashboards, and real-time infrastructure monitoring",
      },
      {
        name: "AWS",
        description: "Cloud infrastructure, compute, networking, and managed services on Amazon Web Services",
      },
      {
        name: "Google Cloud",
        description: "Cloud hosting, APIs, and scalable infrastructure on Google Cloud Platform",
      },
      {
        name: "Azure",
        description: "Cloud services, app hosting, and enterprise infrastructure on Microsoft Azure",
      },
      {
        name: "S3",
        description: "Scalable object storage, asset hosting, and lifecycle policies with Amazon S3",
      },
      {
        name: "MinIO",
        description: "High-performance, self-hosted S3-compatible object storage",
      },
      {
        name: "Linux",
        description: "Server administration, command-line workflows, and shell scripting",
      },
    ],
  },
  {
    category: "Tools",
    items: [
      {
        name: "VS Code",
        description: "Primary code editor with extensions, debugging, and integrated Git workflows",
      },
      {
        name: "Cursor",
        description: "AI-powered code editor for accelerated development, navigation, and refactoring",
      },
      {
        name: "Postman",
        description: "API development, request collections, and automated endpoint testing",
      },
      {
        name: "Insomnia",
        description: "Lightweight REST and GraphQL client for inspecting and debugging APIs",
      },
      {
        name: "Docker Desktop",
        description: "Local container management, Docker Compose stacks, and image builds",
      },
      {
        name: "DBeaver",
        description: "Universal database client for querying and managing relational and NoSQL databases",
      },
      {
        name: "Swagger",
        description: "OpenAPI specification, interactive API documentation, and schema testing",
      },
      {
        name: "Bash / Terminal",
        description: "Command-line productivity, shell scripting, and developer automation",
      },
      {
        name: "Jira",
        description: "Agile sprint planning, issue tracking, and engineering workflow management",
      },
      {
        name: "Notion",
        description: "Technical documentation, architecture notes, and project knowledge bases",
      },
      {
        name: "Slack",
        description: "Team communication, workflow integrations, and engineering collaboration",
      },
    ],
  },
];
