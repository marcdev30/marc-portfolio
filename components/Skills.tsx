"use client";
import { useLanguage } from "@/contexts/LanguageContext";

const Skills = () => {
  const { t } = useLanguage();

  const skillCategories = [
    {
      title: t("skills.frontend"),
      skills: ["React", "Next.js", "Tailwind CSS"],
    },
    {
      title: t("skills.backend"),
      skills: [
        "Node.js",
        "Nest.js",
        "Express",
        "TypeScript",
        "PostgreSQL",
        "MySQL",
        "REST APIs",
        "Python",
      ],
    },
    {
      title: t("skills.devops"),
      skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux"],
    },
    {
      title: t("skills.other"),
      skills: [
        "Git",
        "Agile/Scrum",
        "Testing",
        "System Design",
        "Security",
        "Performance",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          {t("skills.title")}
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 bg-background text-foreground/80 text-sm rounded-full border border-border hover:border-primary hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
