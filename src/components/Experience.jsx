import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

// Tecnologías usadas en cada trabajo (los textos están en src/i18n.js)
const jobs = [
  {
    id: "ab",
    tags: ["C#", "ASP.NET MVC", "VB.NET", "JavaScript", "Entity Framework", "SQL Server", "DevExpress / DevExtreme"],
  },
  { id: "ucr", tags: [] },
];

const studies = ["ucr", "ctp"];

function Experience() {
  const { t } = useTranslation();

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">{t("experience.title")}</h2>

      <div className="experience-grid">
        {/* Experiencia laboral */}
        <div>
          <h3 className="timeline-heading">
            <FaBriefcase /> {t("experience.work")}
          </h3>

          <div className="timeline">
            {jobs.map((job) => (
              <div className="timeline-item" key={job.id}>
                <span className="timeline-period">
                  {t(`experience.jobs.${job.id}.period`)}
                </span>
                <h4>{t(`experience.jobs.${job.id}.role`)}</h4>
                <span className="timeline-place">
                  {t(`experience.jobs.${job.id}.company`)}
                </span>

                <ul>
                  {t(`experience.jobs.${job.id}.points`, { returnObjects: true }).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {job.tags.length > 0 && (
                  <div className="project-tags">
                    {job.tags.map((tag) => (
                      <span key={tag} className="tag-badge">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Formación académica */}
        <div>
          <h3 className="timeline-heading">
            <FaGraduationCap /> {t("experience.education")}
          </h3>

          <div className="timeline">
            {studies.map((id) => (
              <div className="timeline-item" key={id}>
                <span className="timeline-period">
                  {t(`experience.studies.${id}.period`)}
                </span>
                <h4>{t(`experience.studies.${id}.title`)}</h4>
                <span className="timeline-place">
                  {t(`experience.studies.${id}.place`)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default Experience;
