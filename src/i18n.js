import i18n from "i18next";
import { initReactI18next } from "react-i18next";

/*
  Todos los textos del portafolio, en español (es) e inglés (en).
  Para cambiar un texto, búscalo aquí y edítalo en los dos idiomas.
*/
const resources = {
  es: {
    translation: {
      meta: {
        title: "Silvia Gamboa Madrigal | Desarrolladora Full Stack",
      },
      nav: {
        projects: "Proyectos",
        experience: "Experiencia",
        skills: "Skills",
        about: "Sobre mí",
        contact: "Contacto",
        theme: "Cambiar tema",
        menu: "Abrir menú",
        language: "Ver en inglés",
      },
      hero: {
        role: "Desarrolladora Full Stack",
        status: "Disponible para nuevas oportunidades",
        description:
          "Desarrollo aplicaciones web completas con .NET, Angular, React y SQL Server. Egresada de Informática Empresarial de la UCR, con experiencia en sistemas empresariales en producción.",
        location: "Turrialba, Costa Rica",
        projects: "Ver proyectos",
        cv: "Ver CV",
      },
      projects: {
        title: "PROYECTOS DESTACADOS",
        subtitle:
          "Cada demo es un video corto con subtítulos que muestra el proyecto funcionando.",
        contribution: "Mi aporte",
        demo: "Ver demo",
        live: "Ver sitio",
        backend: "Backend",
        close: "Cerrar video",
        items: {
          hotel: {
            title: "Hotel Marea Azul",
            type: "Sistema de reservas hoteleras · Proyecto en equipo",
            description:
              "Aplicación web con sitio para clientes y panel administrativo para gestionar reservas, habitaciones y disponibilidad. Backend en C# y .NET Core con Clean Architecture, base de datos en SQL Server y frontend en Angular, bajo Scrum.",
            contribution:
              "Módulos de Estado del Hotel y Bitácoras en el panel administrativo; carrito de reservas con filtrado de habitaciones y cálculo de precios en el sitio de clientes. Scrum Master en uno de los sprints.",
          },
          canchas: {
            title: "Canchas La Dominica",
            type: "Plataforma de reservas · Proyecto en equipo",
            description:
              "Plataforma web para reservar canchas sintéticas en Turrialba: calendario de disponibilidad, cálculo del pago y tienda deportiva, con un panel para administrar reservas, productos, anuncios y preguntas frecuentes.",
            contribution:
              "Creé el proyecto, diseñé la interfaz en Figma y desarrollé la mayor parte del sistema.",
          },
          meliponario: {
            title: "Abejas Meliponas – Sede del Atlántico (TC-627)",
            type: "Plataforma educativa · UCR",
            description:
              "Plataforma educativa sobre las abejas nativas sin aguijón de la Sede del Atlántico: catálogo de especies, mapa interactivo de colmenas y cuatro juegos para escuelas y colegios.",
            contribution:
              "Rediseño 2026 de la interfaz y optimización del código; imágenes de los mini tutoriales y un nivel nuevo del juego de memoria.",
          },
          turrimood: {
            title: "Turrimood",
            type: "Landing page · React",
            description:
              "Landing page de una receta de mermelada de fresa para una marca ficticia que resalta la cocina de Turrialba. Tiene animaciones al hacer scroll y navegación interactiva por pasos. Originalmente consumía una API propia en Node.js y Express.",
          },
          rick: {
            title: "Rick and Morty",
            type: "Consumo de API · React",
            description:
              "Consume la API pública de Rick and Morty para mostrar los personajes, su especie y la cantidad de episodios en los que aparecen.",
          },
        },
      },
      experience: {
        title: "EXPERIENCIA",
        work: "Experiencia laboral",
        education: "Formación",
        jobs: {
          ab: {
            role: "Desarrolladora Full Stack · Práctica profesional",
            company: "A&B Technology Solutions",
            period: "Ago 2026 – Nov 2026 · 527 horas",
            points: [
              "Desarrollo y mantenimiento de módulos de un ERP empresarial con enfoque clínico en producción, implementando casos de uso de punta a punta (frontend, backend y base de datos).",
              "Contabilidad: mejoras al módulo de bancos, cartera de documentos por pagar (listado y aprobación), conceptos de gasto con simulación previa y aplicación a cuentas contables, y registro de activos fijos (donaciones y reingresos).",
              "Compras y Recursos Humanos: historial de requisiciones con carga de documentos y simulaciones de aumentos salariales.",
              "Revisión y corrección de procedimientos almacenados, scripts para producción, reportes exportables a PDF y Excel con DevExpress/DevExtreme y Git.",
              "Revisión de historias de usuario y documentación contra lo desarrollado, y pruebas funcionales de pantallas y flujos.",
            ],
          },
          ucr: {
            role: "Asistente de Laboratorios de Informática",
            company: "Universidad de Costa Rica",
            period: "2024 – 2025",
            points: [
              "Soporte técnico a usuarios, ensamblaje de hardware, actualizaciones de software y configuración de equipos.",
            ],
          },
        },
        studies: {
          ucr: {
            title: "Bachillerato en Informática Empresarial (Egresada)",
            place: "Universidad de Costa Rica, Sede del Atlántico",
            period: "2022 – 2026",
          },
          ctp: {
            title: "Técnico Medio en Informática en Redes de Computadoras",
            place: "Colegio Técnico Profesional La Suiza",
            period: "2019 – 2021",
          },
        },
      },
      skills: {
        title: "STACK TECNOLÓGICO",
        groups: {
          backend: "Backend",
          frontend: "Frontend",
          data: "Bases de datos",
          tools: "Arquitectura y herramientas",
        },
      },
      about: {
        title: "SOBRE MÍ",
        p1: "Soy desarrolladora Full Stack, egresada del Bachillerato en Informática Empresarial de la Universidad de Costa Rica. En mi práctica profesional en A&B Technology Solutions trabajé en un ERP empresarial con enfoque clínico en producción, en módulos de Contabilidad, Compras y Recursos Humanos, con C#, ASP.NET Core MVC, Entity Framework Core y SQL Server.",
        p2: "Me gusta construir soluciones completas, desde la base de datos hasta la interfaz, y cuidar que se vean bien y sean fáciles de usar. En mis proyectos he aplicado Clean Architecture, APIs REST, Angular y React, y he sido Scrum Master de mi equipo.",
        languagesTitle: "Idiomas",
        languages: [
          "Español: nativo",
          "Inglés: intermedio (lectura y comprensión técnica avanzada; conversación en desarrollo)",
        ],
        certsTitle: "Certificaciones y cursos",
        certs: [
          "PMI · Fundamentos de Gestión de Proyectos Ágil y Predictiva (2026)",
          "CINDEA Dr. Clodomiro Picado · Inglés Avanzado (2026)",
          "Fundación Omar Dengo · Análisis y Visualización de Datos con Power BI (2021)",
          "CISCO · IT Essentials (2019)",
        ],
      },
      contact: {
        title: "CONTACTO",
        text: "¿Tienes una vacante o un proyecto en mente? Escríbeme y con gusto conversamos.",
        copy: "Copiar correo",
        copied: "¡Copiado!",
      },
      footer: {
        made: "Hecho con React y Vite",
      },
    },
  },

  en: {
    translation: {
      meta: {
        title: "Silvia Gamboa Madrigal | Full Stack Developer",
      },
      nav: {
        projects: "Projects",
        experience: "Experience",
        skills: "Skills",
        about: "About",
        contact: "Contact",
        theme: "Toggle theme",
        menu: "Open menu",
        language: "Ver en español",
      },
      hero: {
        role: "Full Stack Developer",
        status: "Open to new opportunities",
        description:
          "I build end-to-end web applications with .NET, Angular, React and SQL Server. Business Informatics graduate from the University of Costa Rica, with experience on enterprise systems in production.",
        location: "Turrialba, Costa Rica",
        projects: "View projects",
        cv: "Resume (Spanish)",
      },
      projects: {
        title: "FEATURED PROJECTS",
        subtitle:
          "Each demo is a short video with subtitles (in Spanish) showing the project in action.",
        contribution: "My contribution",
        demo: "Watch demo",
        live: "Live site",
        backend: "Backend",
        close: "Close video",
        items: {
          hotel: {
            title: "Hotel Marea Azul",
            type: "Hotel booking system · Team project",
            description:
              "Web application with a customer site and an admin panel to manage bookings, rooms and availability. C# and .NET Core backend with Clean Architecture, SQL Server database and Angular frontend, built with Scrum.",
            contribution:
              "Hotel Status and Activity Log modules in the admin panel; booking cart with room filtering and price calculation on the customer site. Scrum Master for one of the sprints.",
          },
          canchas: {
            title: "Canchas La Dominica",
            type: "Booking platform · Team project",
            description:
              "Web platform to book synthetic soccer fields in Turrialba: availability calendar, payment calculation and a sports shop, plus a panel to manage bookings, products, announcements and FAQs.",
            contribution:
              "I created the project, designed the interface in Figma and developed most of the system.",
          },
          meliponario: {
            title: "Stingless Bees – Atlantic Campus (TC-627)",
            type: "Educational platform · UCR",
            description:
              "Educational platform about the native stingless bees of the UCR Atlantic Campus: species catalog, interactive hive map and four games for schools.",
            contribution:
              "2026 interface redesign and code optimization; artwork for the mini tutorials and a new level for the memory game.",
          },
          turrimood: {
            title: "Turrimood",
            type: "Landing page · React",
            description:
              "Landing page for a strawberry jam recipe for a fictional brand that celebrates Turrialba's cuisine. It features scroll animations and interactive step-by-step navigation. It originally consumed its own Node.js and Express API.",
          },
          rick: {
            title: "Rick and Morty",
            type: "API consumption · React",
            description:
              "Consumes the public Rick and Morty API to display characters, their species and the number of episodes they appear in.",
          },
        },
      },
      experience: {
        title: "EXPERIENCE",
        work: "Work experience",
        education: "Education",
        jobs: {
          ab: {
            role: "Full Stack Developer · Internship",
            company: "A&B Technology Solutions",
            period: "Aug 2026 – Nov 2026 · 527 hours",
            points: [
              "Developed and maintained modules of a clinical enterprise ERP in production, delivering use cases end to end (frontend, backend and database).",
              "Accounting: improvements to the banking module, payable documents portfolio (listing and approval), expense concepts with a preview simulation applied to ledger accounts, and fixed asset registration (donations and re-entries).",
              "Purchasing and Human Resources: requisition history with document upload and salary increase simulations.",
              "Reviewed and fixed stored procedures, production change scripts, PDF/Excel exportable reports with DevExpress/DevExtreme, and Git.",
              "Reviewed user stories and documentation against the implementation, and ran functional testing of screens and flows.",
            ],
          },
          ucr: {
            role: "Computer Lab Assistant",
            company: "University of Costa Rica",
            period: "2024 – 2025",
            points: [
              "User technical support, hardware assembly, software updates and computer setup.",
            ],
          },
        },
        studies: {
          ucr: {
            title: "Bachelor's in Business Informatics (Graduate)",
            place: "University of Costa Rica, Atlantic Campus",
            period: "2022 – 2026",
          },
          ctp: {
            title: "Technical Degree in Computer Networks",
            place: "Colegio Técnico Profesional La Suiza",
            period: "2019 – 2021",
          },
        },
      },
      skills: {
        title: "TECH STACK",
        groups: {
          backend: "Backend",
          frontend: "Frontend",
          data: "Databases",
          tools: "Architecture & tools",
        },
      },
      about: {
        title: "ABOUT ME",
        p1: "I'm a Full Stack Developer and a Business Informatics graduate from the University of Costa Rica. During my internship at A&B Technology Solutions I worked on a clinical enterprise ERP in production, on Accounting, Purchasing and Human Resources modules, using C#, ASP.NET Core MVC, Entity Framework Core and SQL Server.",
        p2: "I enjoy building complete solutions, from the database to the interface, and making sure they look good and are easy to use. In my projects I've applied Clean Architecture, REST APIs, Angular and React, and I've served as Scrum Master for my team.",
        languagesTitle: "Languages",
        languages: [
          "Spanish: native",
          "English: intermediate (strong technical reading; conversation in progress)",
        ],
        certsTitle: "Certifications & courses",
        certs: [
          "PMI · Agile and Predictive Project Management Fundamentals (2026)",
          "CINDEA Dr. Clodomiro Picado · Advanced English (2026)",
          "Fundación Omar Dengo · Data Analysis and Visualization with Power BI (2021)",
          "CISCO · IT Essentials (2019)",
        ],
      },
      contact: {
        title: "CONTACT",
        text: "Have a job opening or a project in mind? Send me a message and let's talk.",
        copy: "Copy email",
        copied: "Copied!",
      },
      footer: {
        made: "Built with React and Vite",
      },
    },
  },
};

// Idioma guardado (si la persona ya lo cambió antes); si no, español
let savedLanguage = "es";
try {
  savedLanguage = localStorage.getItem("lang") || "es";
} catch {
  // Si el navegador no permite localStorage, se queda en español
}

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: "es",
  interpolation: { escapeValue: false },
});

// Mantiene sincronizados el idioma de la página, el título y la preferencia guardada
const syncDocument = (lng) => {
  document.documentElement.lang = lng;
  document.title = i18n.t("meta.title");
  try {
    localStorage.setItem("lang", lng);
  } catch {
    // Sin localStorage no se guarda la preferencia
  }
};

syncDocument(i18n.language);
i18n.on("languageChanged", syncDocument);

export default i18n;
