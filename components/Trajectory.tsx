"use client";

import { Calendar, Building } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Trajectory = () => {
  const { t } = useLanguage();

  const positions = [
    {
      title: t("trajectory.position1.title"),
      company: t("trajectory.position1.company"),
      period: t("trajectory.position1.period"),
      description: t("trajectory.position1.desc"),
      tech: [
        "React",
        "Next.js",
        "React Native",
        "Node.js",
        "Nest.js",
        "AWS",
        "PostgreSQL",
        "Docker",
        "Tailwind CSS",
      ],
      current: false,
    },
    {
      title: t("trajectory.position2.title"),
      company: t("trajectory.position2.company"),
      period: t("trajectory.position2.period"),
      description: t("trajectory.position2.desc"),
      tech: [
        "Node.js",
        "Nest.js",
        "React",
        "Next.js",
        "TypeScript",
        "REST API",
        "AWS",
        "Docker",
        "MongoDB",
      ],
      current: false,
    },
    {
      title: t("trajectory.position3.title"),
      company: t("trajectory.position3.company"),
      period: t("trajectory.position3.period"),
      description: t("trajectory.position3.desc"),
      tech: [
        "Node.js",
        "Express",
        "Nest.js",
        "React",
        "Next.js",
        "JavaScript",
        "TypeScript",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      current: false,
    },
    {
      title: t("trajectory.position4.title"),
      company: t("trajectory.position4.company"),
      period: t("trajectory.position4.period"),
      description: t("trajectory.position4.desc"),
      tech: [
        "Node.js",
        "Express",
        "Nest.js",
        "React",
        "Next.js",
        "JavaScript",
        "TypeScript",
        "MySQL",
        "PostgreSQL",
        "Python",
        "Tailwind CSS",
      ],
      current: false,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          {t("trajectory.title")}
        </h2>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {positions.map((position, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full md:-translate-x-1/2 -translate-x-1/2 mt-6 z-10 ring-4 ring-background">
                {position.current && (
                  <span className="absolute inset-0 animate-ping bg-primary rounded-full opacity-75" />
                )}
              </div>

              {/* Content Card */}
              <div
                className={`ml-6 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                }`}
              >
                <div className="bg-background rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                  {position.current && (
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-3">
                      {t("trajectory.present")}
                    </span>
                  )}

                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {position.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1.5">
                      <Building className="h-4 w-4" />
                      {position.company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      {position.period}
                    </span>
                  </div>

                  <p className="text-foreground/70 text-sm mb-4">
                    {position.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {position.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-card text-foreground/70 text-xs rounded border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Spacer for opposite side */}
              <div className="hidden md:block md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trajectory;
