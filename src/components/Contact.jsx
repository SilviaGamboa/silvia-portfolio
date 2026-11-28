import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaGithub, FaLinkedin, FaEnvelope, FaRegCopy, FaCheck } from "react-icons/fa";

const EMAIL = "silgamboam@gmail.com";

function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Si el navegador no permite copiar, el correo sigue visible para copiarlo a mano
    }
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2 className="section-title">{t("contact.title")}</h2>

      <div className="contact-card">
        <p className="contact-text">{t("contact.text")}</p>

        <div className="contact-email">
          <a href={`mailto:${EMAIL}`} className="btn primary">
            <FaEnvelope /> {EMAIL}
          </a>
          <button className="copy-btn" onClick={copyEmail}>
            {copied ? <FaCheck /> : <FaRegCopy />}
            {copied ? t("contact.copied") : t("contact.copy")}
          </button>
        </div>

        <div className="contact-icons">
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
        </div>
      </div>
    </motion.section>
  );
}

export default Contact;
