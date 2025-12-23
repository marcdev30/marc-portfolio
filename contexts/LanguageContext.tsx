"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "es";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Nav
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Trajectory",
    "nav.contact": "Contact",

    // Hero
    "hero.greeting": "Hello, I am",
    "hero.name": "Marc Colldeforns Armero",
    "hero.title": "Senior Full-Stack Developer",
    "hero.subtitle":
      "Building scalable web applications with modern technologies. 6+ years crafting digital experiences.",
    "hero.cta": "View My Work",
    "hero.contact": "Get In Touch",

    // About
    "about.title": "About Me",
    "about.p1":
      "I'm a passionate full-stack developer with over 6 years of experience building robust, scalable applications. I specialize in React, Node.js, and cloud architecture.",
    "about.p2":
      "I love solving complex problems and turning ideas into elegant, efficient code. My approach combines technical excellence with a deep understanding of user needs.",
    "about.p3": " ",
    //   "When not coding, you can find me contributing to open-source projects, mentoring junior developers, or exploring new technologies.",
    "about.experience": "Years Experience",
    "about.projects": "Projects Delivered",
    "about.technologies": "Technologies Mastered",

    // Skills
    "skills.title": "Technologies & Skills",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.devops": "DevOps & Cloud",
    "skills.other": "Other",

    // Trajectory
    "trajectory.title": "My Trajectory",
    "trajectory.present": "Present",
    "trajectory.position1.title": "CTO & Full-Stack Developer",
    "trajectory.position1.company": "TalkTime AI",
    "trajectory.position1.period": "Mar 2025 - Nov 2025",
    "trajectory.position1.desc":
      "Built TalkTime, an interactive chatbot game that helps users improve English through realistic voice conversations, as the sole developer and technology lead.",
    "trajectory.position2.title": "Senior Full-Stack Developer",
    "trajectory.position2.company": "Inmobiliaria Ibercasa",
    "trajectory.position2.period": "May 2024 - Sept 2024",
    "trajectory.position2.desc":
      "Senior full-stack developer for the frontend and backend remodelling of a well-known Spanish real estate company. Ibercasa is not just a real estate agency; it also provides management, administration, accounting, legal services, and more. All of these services are supported by a complex and integrated IT system.",
    "trajectory.position3.title": "Full-Stack Developer",
    "trajectory.position3.company": "Achieve.nl",
    "trajectory.position3.period": "Apr 2020 - Jan 2024",
    "trajectory.position3.desc":
      "Full-Stack Developer at a Dutch digital agency. Achieve.nl creates, experiments, and optimizes online campaigns to help companies and brands grow, resulting in more visitors, high-quality leads, and strong revenue.",
    "trajectory.position4.title": "Full-Stack Developer (Freelance)",
    "trajectory.position4.company": "Fiverr",
    "trajectory.position4.period": "Mar 2018 - Sep 2020",
    "trajectory.position4.desc":
      "Worked as a freelance engineer on 20+ projects, primarily with early-stage startups, helping founders turn ideas into reliable, production-ready products.",

    // Contact
    "contact.title": "Get In Touch",
    "contact.subtitle":
      "Have a project in mind? Let's build something amazing together.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",

    // Footer
    "footer.rights": "All rights reserved.",
  },
  es: {
    // Nav
    "nav.about": "Sobre Mí",
    "nav.skills": "Habilidades",
    "nav.projects": "Trayectoria",
    "nav.contact": "Contacto",

    // Hero
    "hero.greeting": "Hola, soy",
    "hero.name": "Marc Colldeforns Armero",
    "hero.title": "Desarrollador Full-Stack Senior",
    "hero.subtitle":
      "Construyendo aplicaciones web escalables con tecnologías modernas. +6 años creando experiencias digitales.",
    "hero.cta": "Ver Mi Trabajo",
    "hero.contact": "Contáctame",

    // About
    "about.title": "Sobre Mí",
    "about.p1":
      "Soy un desarrollador full-stack apasionado con más de 6 años de experiencia construyendo aplicaciones robustas y escalables. Me especializo en React, Node.js y arquitectura en la nube.",
    "about.p2":
      "Me encanta resolver problemas complejos y convertir ideas en código elegante y eficiente. Mi enfoque combina la excelencia técnica con una profunda comprensión de las necesidades del usuario.",
    "about.p3": " ",
    //   "Cuando no estoy programando, puedes encontrarme contribuyendo a proyectos de código abierto, mentorizando desarrolladores junior o explorando nuevas tecnologías.",
    "about.experience": "Años de Experiencia",
    "about.projects": "Proyectos Entregados",
    "about.technologies": "Tecnologías Dominadas",

    // Skills
    "skills.title": "Tecnologías y Habilidades",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.devops": "DevOps y Nube",
    "skills.other": "Otros",

    // Trajectory
    "trajectory.title": "Mi Trayectoria",
    "trajectory.present": "Presente",
    "trajectory.position1.title": "CTO y Desarrollador Full-Stack",
    "trajectory.position1.company": "TalkTime AI",
    "trajectory.position1.period": "Mar 2025 - Nov 2025",
    "trajectory.position1.desc":
      "Construí TalkTime, un juego interactivo de chatbot que ayuda a los usuarios a mejorar su inglés mediante conversaciones de voz realistas, como el único desarrollador y líder tecnológico.",
    "trajectory.position2.title": "Desarrollador Full-Stack Senior",
    "trajectory.position2.company": "Inmobiliaria Ibercasa",
    "trajectory.position2.period": "May 2024 - Sept 2024",
    "trajectory.position2.desc":
      "Desarrollador full-stack senior para la remodelación del frontend y backend de una conocida empresa inmobiliaria española. Ibercasa no es solo una agencia de bienes raíces; también proporciona servicios de gestión, administración, contabilidad, servicios legales y más. Todos estos servicios están respaldados por un complejo sistema informático integrado.",
    "trajectory.position3.title": "Desarrollador Full-Stack",
    "trajectory.position3.company": "Achieve.nl",
    "trajectory.position3.period": "Apr 2020 - Jan 2024",
    "trajectory.position3.desc":
      "Desarrollador Full-Stack en una agencia digital holandesa. Achieve.nl crea, experimenta y optimiza campañas en línea para ayudar a las empresas y marcas a crecer, resultando en más visitantes, leads de alta calidad e ingresos sólidos.",
    "trajectory.position4.title": "Desarrollador Full-Stack (Freelance)",
    "trajectory.position4.company": "Fiverr",
    "trajectory.position4.period": "Mar 2018 - Sep 2020",
    "trajectory.position4.desc":
      "Trabajé como ingeniero freelance en 20+ proyectos, principalmente con startups en etapa inicial, ayudando a los fundadores a convertir ideas en productos confiables y listos para producción.",

    // Contact
    "contact.title": "Contáctame",
    "contact.subtitle":
      "¿Tienes un proyecto en mente? Construyamos algo increíble juntos.",
    "contact.name": "Nombre",
    "contact.email": "Correo Electrónico",
    "contact.message": "Mensaje",
    "contact.send": "Enviar Mensaje",
    "contact.sending": "Enviando...",

    // Footer
    "footer.rights": "Todos los derechos reservados.",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return (
      translations[language][key as keyof (typeof translations)["en"]] || key
    );
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
