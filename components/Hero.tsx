"use client";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary font-mono mb-4 animate-fade-in">
            {t("hero.greeting")}
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4 animate-fade-in-up">
            {t("hero.name")}
          </h1>
          <h2 className="text-2xl md:text-3xl text-muted-foreground font-light mb-6 animate-fade-in-up delay-100">
            {t("hero.title")}
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-8 animate-fade-in-up delay-200">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in-up delay-300">
            <Button size="lg" asChild>
              <a href="#projects">{t("hero.cta")}</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#contact" className="text-black">
                {t("hero.contact")}
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 animate-fade-in-up delay-400">
            <a
              href="https://www.linkedin.com/in/marc-colldeforns-643b56376/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-primary transition-colors"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="mailto:marcc3004@gmail.com"
              className="text-foreground/60 hover:text-primary transition-colors"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-foreground/40" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
