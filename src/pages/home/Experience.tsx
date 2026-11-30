import React from "react";
import { FaBriefcase, FaFolderOpen } from "react-icons/fa";
import { CardSpotlight } from "../../components/ui/aceternity/card-spotlight";
import {
  experienceData,
  type ExperienceItem,
} from "../../config/experienceData";

interface ExperienceCardProps {
  item: ExperienceItem;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ item }) => {
  return (
    <CardSpotlight className="p-5 md:p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-500 ease-in-out">
      <div className="relative z-20 space-y-4">
        {/* Header: Company Name (left, bold) + Duration (right) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
            <h3 className="text-xl font-bold flex items-center gap-2 text-[var(--text)]">
              <span className="text-emerald-600 flex-shrink-0">
                <FaBriefcase />
              </span>
              <span>{item.company}</span>
            </h3>
            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 flex-shrink-0">
              {item.duration}
            </span>
          </div>

          {/* Designation */}
          <p className="mt-1 text-sm sm:text-base font-medium text-neutral-700 dark:text-neutral-300">
            {item.designation}
          </p>
        </div>

        {/* Works / Responsibilities */}
        {item.works.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
              Key Work & Responsibilities
            </h4>
            <ul className="space-y-1.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {item.works.map((work, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5 flex-shrink-0">•</span>
                  <span className="break-words">{work}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Projects Worked On */}
        {item.projects.length > 0 && (
          <div className="pt-2 border-t border-neutral-200/70 dark:border-neutral-800">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2 flex items-center gap-1.5">
              <FaFolderOpen className="text-emerald-600" />
              <span>Projects Worked On</span>
            </h4>
            <div className="space-y-2">
              {item.projects.map((project, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-gray-100/80 dark:bg-neutral-900/90 text-sm"
                >
                  <div className="font-semibold text-[var(--text)]">
                    {project.name}
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </CardSpotlight>
  );
};

const ExperienceSection: React.FC = () => (
  <div className="pt-8" id="experience">
    <h1 className="text-3xl font-bold mb-2 text-[var(--text)]">EXPERIENCE</h1>
    <p className="text-neutral-600 dark:text-neutral-400 mb-4">
      An overview of my professional journey, roles, and the projects I&apos;ve contributed to.
    </p>

    <section className="p-4 md:p-8 bg-gradient-to-b max-w-4xl">
      <div className="grid grid-cols-1 gap-6">
        {experienceData.map((item, idx) => (
          <ExperienceCard key={idx} item={item} />
        ))}
      </div>
    </section>
  </div>
);

export default ExperienceSection;
