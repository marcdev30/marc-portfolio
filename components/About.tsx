"use client";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();

  const stats = [
    { number: "6+", label: t("about.experience") },
    { number: "25+", label: t("about.projects") },
    { number: "15+", label: t("about.technologies") },
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          {t("about.title")}
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden">
                <div className="w-48 h-48 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-6xl font-bold text-secondary-foreground font-mono">
                    M
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            </div>

            {/* Bio */}
            <div className="space-y-4">
              <p className="text-foreground/80 leading-relaxed">
                {t("about.p1")}
              </p>
              <p className="text-foreground/80 leading-relaxed">
                {t("about.p2")}
              </p>
              <p className="text-foreground/80 leading-relaxed">
                {t("about.p3")}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
