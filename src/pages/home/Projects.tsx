import ProjectCard from "../../components/ui/common/project-card";

const projects = [
  {
    title: "Compass",
    description:
      "Plan, track, and ship. A sleek glassmorphic project & task tracker with multi-workspace management, Kanban boards, calendar views, and team analytics.",
    techStack: [
      "Next.js",
      "Tailwind CSS",
      "Appwrite",
      "TypeScript",
    ],
    imageUrl: "/assets/projects/Compass.png",
    imageSrcSet:
      "/assets/projects/Compass-400w.webp 400w, /assets/projects/Compass-800w.webp 800w",
    github: "https://github.com/js-developer-codebase/compass",
    liveUrl: "https://web-compass.netlify.app",
    live: true,
  },
  {
    title: "Zync Call",
    description:
      "Zync Call is a video conferencing web application. It pairs Clerk authentication with the GetStream Video SDK (WebRTC) to support instant meetings, scheduled calls, permanent personal rooms, screen sharing, call recordings, and dynamic speaker/grid layouts.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Clerk",
      "WebRTC"
    ],
    imageUrl: "/assets/projects/zync-call.png",
    imageSrcSet:
      "/assets/projects/zync-call-400w.webp 400w, /assets/projects/zync-call-800w.webp 800w",
    github: "https://github.com/js-developer-codebase/zync-call",
    liveUrl: "https://zync-call.vercel.app",
    live: true,
  },
  {
    title: "Craftale",
    description:
      "Craftale is a custom-built, VS Code–style desktop IDE that runs any project, tracks file changes, and integrates Git, all in one workspace.",
    techStack: [
      "Svelte",
      "Electron.js",
      "Monaco",
      "Node.js",
    ],
    imageUrl: "/assets/projects/craftle.png",
    imageSrcSet:
      "/assets/projects/craftle-400w.webp 400w, /assets/projects/craftle-800w.webp 800w",
    github: "https://github.com/js-developer-codebase/craftale",
    live: true,
  },
  {
    title: "Medistra HMS",
    description:
      "Medistra HMS is an enterprise-grade, full-stack Hospital Management & Electronic Medical Record (EMR) platform engineered for tertiary and quaternary care healthcare institutions.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Mongo DB",
      "Zod",
    ],
    imageUrl: "/assets/projects/medistra.png",
    imageSrcSet:
      "/assets/projects/medistra-400w.webp 400w, /assets/projects/medistra-800w.webp 800w",
    github: "https://github.com/js-developer-codebase/medistra-hms",
    liveUrl: "https://medistra-hms.netlify.app/",
    live: true,
  },
];

export default function Projects() {
  return (
    <div className="pt-8" id="projects">
      <h1 className="text-3xl font-bold mb-2">FEATURED PROJECTS</h1>
      <p className="text-neutral-600 dark:text-neutral-400 mb-2">
        A showcase of my recent work, highlighting the technologies I've used and the problems I've solved.
      </p>
      <section className="p-6 md:p-12 bg-gradient-to-b max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[1fr] justify-items-center">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              techStack={project.techStack}
              imageUrl={project.imageUrl}
              imageSrcSet={project.imageSrcSet}
              github={project.github}
              liveUrl={project.liveUrl}
              live={project.live}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
