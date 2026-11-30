export interface ExperienceProject {
  name: string;
  summary: string;
}

export interface ExperienceItem {
  company: string;
  duration: string;
  designation: string;
  works: string[];
  projects: ExperienceProject[];
}

export const experienceData: ExperienceItem[] = [
  {
    company: "Nevaeh Technology",
    duration: "Jun 2025 – Oct 2026",
    designation: "Fullstack Developer, Team Lead",
    works: [
      "Owned system architecture, technical governance, and cross-functional delivery for high-availability government and judicial platforms.",
      "Led full-stack engineering across the product lifecycle using React.js, Redux, Bootstrap, Express.js, and MongoDB.",
      "Directed security configuration, custom metadata schemas, and role-based access permissions for enterprise document management.",
    ],
    projects: [
      {
        name: "e-Nathikaran (West Bengal Land Records System)",
        summary:
          "Headed full-stack engineering across the product lifecycle using React.js, Redux, Bootstrap, Express.js, and MongoDB. Owned system architecture, technical governance, and cross-functional delivery to build a high-availability government application.",
      },
      {
        name: "Enterprise DMS (Tripura High Court)",
        summary:
          "Managed the adaptation and security configuration of the open-source DSpace repository, directing the implementation of custom metadata schemas and role-based access permissions for judicial document management.",
      },
    ],
  },
  {
    company: "eDominer Technologies",
    duration: "Oct 2023 – Apr 2025",
    designation: "Web Developer",
    works: [
      "Developed the Expand smERP product website and improved UI/UX by implementing SEO strategies and analyzing user behavior through Google Analytics and Microsoft Clarity.",
      "Rebuilt the Expand smERP frontend and resolved complex system bugs to enhance overall performance and user experience.",
    ],
    projects: [
      {
        name: "Expand smERP Product Website",
        summary:
          "Developed the Expand smERP product website and improved UI/UX by implementing SEO strategies and analyzing user behavior through Google Analytics and Microsoft Clarity.",
      },
      {
        name: "Expand smERP Web Application",
        summary:
          "Rebuilt the Expand smERP frontend and resolved complex system bugs to enhance overall application performance and user experience.",
      },
    ],
  },
  {
    company: "EMEI",
    duration: "Aug 2023 – Oct 2023",
    designation: "Trainee",
    works: [
      "Gained hands-on experience in component-based architecture and state management.",
      "Built a dynamic, full-stack Food Delivery Application using React.js and Bootstrap.",
    ],
    projects: [
      {
        name: "Food Delivery Application",
        summary:
          "Dynamic, full-stack food delivery web application built with React.js and Bootstrap, applying component-based architecture and state management.",
      },
    ],
  },
  {
    company: "School Dekho",
    duration: "Jan 2023 – Feb 2026",
    designation: "Data Analyst Intern",
    works: [
      "Analyzed platform datasets, cleaned structured records, and generated actionable reporting dashboards.",
      "Supported data validation and internal operations to improve listing accuracy and insights.",
    ],
    projects: [],
  },
];
