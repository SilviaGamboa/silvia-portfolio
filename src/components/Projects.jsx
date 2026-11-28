import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaPlay, FaExternalLinkAlt, FaGithub } from "react-icons/fa";

import VideoModal from "./VideoModal";

import hotelImg from "../assets/hotel-marea-azul.webp";
import canchasImg from "../assets/canchas.webp";
import meliponarioImg from "../assets/meliponario.webp";
import turrimoodImg from "../assets/turrimood.webp";
import rickImg from "../assets/rick-morty.webp";

/*
  Datos de cada proyecto. Los textos (título, descripción, aporte)
  están en src/i18n.js, dentro de projects.items.<id>.
  - video: enlace de Google Drive terminado en /preview
  - demo: sitio publicado (opcional)
  - backend: repositorio del backend (opcional)
  - hasContribution: true si el proyecto fue en equipo y se muestra "Mi aporte"
*/
const projects = [
  {
    id: "hotel",
    image: hotelImg,
    tags: ["C#", ".NET Core", "Angular", "SQL Server", "Dapper", "Clean Architecture", "Scrum"],
    video: "https://drive.google.com/file/d/1CbtMh8mjXlGskKJ1P5CfQSHsFmnfTWWr/preview",
    github: "https://github.com/Vic2002UCR/MareaAzulFrontendAdmin",
    hasContribution: true,
  },
  {
    id: "canchas",
    image: canchasImg,
    tags: ["React", "Node.js", "MongoDB", "Figma"],
    video: "https://drive.google.com/file/d/1-T2PZ4LUDBqx001BmyZkeKAXIpnvVeD5/preview",
    hasContribution: true,
  },
  {
    id: "meliponario",
    image: meliponarioImg,
    tags: ["PHP", "JavaScript", "MVC", "HTML5", "CSS3"],
    video: "https://drive.google.com/file/d/1e5k-O27Y6yKWQXsbCIOThZ1-Dm_faAUs/preview",
    github: "https://github.com/yoselinporras/TCUAbejas",
    hasContribution: true,
  },
  {
    id: "turrimood",
    image: turrimoodImg,
    tags: ["React", "Vite", "Framer Motion", "Node.js", "Express"],
    demo: "https://silviagamboa.github.io/FrontendTurrimood/",
    github: "https://github.com/SilviaGamboa/FrontendTurrimood",
    backend: "https://github.com/SilviaGamboa/BackendTurrimood",
  },
  {
    id: "rick",
    image: rickImg,
    tags: ["React", "JavaScript", "Bootstrap", "API REST"],
    demo: "https://silviagamboa.github.io/paginaRickandMorty/",
    github: "https://github.com/SilviaGamboa/paginaRickandMorty",
  },
];

// Configuración de animación para que las tarjetas entren una tras otra de forma fluida
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.8, 0.25, 1] } },
};

function Projects() {
  const { t } = useTranslation();

  // Video que se está mostrando en el modal (null = cerrado)
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section id="projects">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {t("projects.title")}
      </motion.h2>

      <p className="section-subtitle">{t("projects.subtitle")}</p>

      {/* Grid animada por Framer Motion */}
      <motion.div
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {projects.map((project) => {
          const title = t(`projects.items.${project.id}.title`);

          return (
            <motion.article
              className="project-card"
              key={project.id}
              variants={cardVariants}
            >
              <div className="img-container">
                <img src={project.image} alt={title} loading="lazy" />

                {/* Botón de play sobre la imagen cuando hay video */}
                {project.video && (
                  <button
                    className="play-overlay"
                    onClick={() => setActiveVideo({ title, url: project.video })}
                    aria-label={`${t("projects.demo")}: ${title}`}
                  >
                    <span className="play-circle">
                      <FaPlay />
                    </span>
                  </button>
                )}
              </div>

              <div className="project-content">
                <span className="project-type">
                  {t(`projects.items.${project.id}.type`)}
                </span>
                <h3>{title}</h3>
                <p>{t(`projects.items.${project.id}.description`)}</p>

                {project.hasContribution && (
                  <div className="project-contribution">
                    <strong>{t("projects.contribution")}</strong>
                    <p>{t(`projects.items.${project.id}.contribution`)}</p>
                  </div>
                )}

                {/* Tags del Stack Tecnológico */}
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-badge">{tag}</span>
                  ))}
                </div>

                {/* Enlaces: demo en video, sitio publicado y repositorios */}
                <div className="project-links">
                  {project.video && (
                    <button
                      className="proj-link live"
                      onClick={() => setActiveVideo({ title, url: project.video })}
                    >
                      <FaPlay /> {t("projects.demo")}
                    </button>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-link live"
                    >
                      <FaExternalLinkAlt /> {t("projects.live")}
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-link git"
                    >
                      <FaGithub /> GitHub
                    </a>
                  )}

                  {project.backend && (
                    <a
                      href={project.backend}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-link git"
                    >
                      <FaGithub /> {t("projects.backend")}
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      {activeVideo && (
        <VideoModal
          title={activeVideo.title}
          url={activeVideo.url}
          closeLabel={t("projects.close")}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </section>
  );
}

export default Projects;
