import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaLanguage, FaCertificate } from "react-icons/fa";

function About() {
  const { t } = useTranslation();

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2 className="section-title">{t("about.title")}</h2>

      <div className="about-grid">
        <div className="card about-text">
          <p>{t("about.p1")}</p>
          <p>{t("about.p2")}</p>
        </div>

        <div className="about-side">
          <div className="card about-mini">
            <h3>
              <FaLanguage /> {t("about.languagesTitle")}
            </h3>
            <ul>
              {t("about.languages", { returnObjects: true }).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="card about-mini">
            <h3>
              <FaCertificate /> {t("about.certsTitle")}
            </h3>
            <ul>
              {t("about.certs", { returnObjects: true }).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default About;
