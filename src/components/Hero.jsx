import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

// El CV está en la carpeta public; BASE_URL agrega "/silvia-portfolio/" al publicar
const cv = `${import.meta.env.BASE_URL}SilviaGamboaMadrigalCV.pdf`;

function Hero() {
  const { t } = useTranslation();

  return (
    <motion.section
      className="hero"
      id="hero"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="hero-badges">
        <span className="hero-role">{t("hero.role")}</span>
        <span className="hero-status">
          <span className="status-dot"></span>
          {t("hero.status")}
        </span>
      </div>

      <h1>
        Silvia
        <span className="gradient"> Gamboa </span>
      </h1>

      <p>{t("hero.description")}</p>

      <span className="hero-location">
        <FaMapMarkerAlt /> {t("hero.location")}
      </span>

      <div className="hero-buttons">
        <a href="#projects" className="btn primary">
          {t("hero.projects")}
        </a>

        <a
          href={cv}
          target="_blank"
          rel="noopener noreferrer"
          className="btn secondary"
        >
          {t("hero.cv")}
        </a>
      </div>

      <div className="hero-socials">
        <a
          href="https://github.com/SilviaGamboa"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/silvia-gamboa-71118227b"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
        <a href="mailto:silgamboam@gmail.com" aria-label="Email">
          <FaEnvelope />
        </a>
      </div>
    </motion.section>
  );
}

export default Hero;
