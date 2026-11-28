import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

function Navbar() {
  const { t, i18n } = useTranslation();

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "light";
    } catch {
      return "light";
    }
  });

  // Estado para controlar el menú móvil
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Sin localStorage no se guarda la preferencia
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  // Cambia entre español e inglés
  const isSpanish = i18n.language.startsWith("es");
  const toggleLanguage = () => {
    i18n.changeLanguage(isSpanish ? "en" : "es");
  };

  // Cierra el menú automáticamente al hacer clic en un enlace
  const closeMenu = () => setIsOpen(false);

  return (
    <nav>
      <div className="logo">
        <a href="#hero" onClick={closeMenu}>
          Silvia Gamboa
        </a>
      </div>

      {/* Renderizado condicional de la clase 'open' según el estado */}
      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <a href="#projects" onClick={closeMenu}>{t("nav.projects")}</a>
        <a href="#experience" onClick={closeMenu}>{t("nav.experience")}</a>
        <a href="#skills" onClick={closeMenu}>{t("nav.skills")}</a>
        <a href="#about" onClick={closeMenu}>{t("nav.about")}</a>
        <a href="#contact" onClick={closeMenu}>{t("nav.contact")}</a>
      </div>

      <div className="nav-actions">
        <button
          className="lang-toggle"
          onClick={toggleLanguage}
          aria-label={t("nav.language")}
          title={t("nav.language")}
        >
          <span className={isSpanish ? "active" : ""}>ES</span>
          <span className="lang-divider">/</span>
          <span className={!isSpanish ? "active" : ""}>EN</span>
        </button>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={t("nav.theme")}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        {/* Botón Hamburguesa que cambia de forma al abrirse */}
        <button
          className={`menu-toggle ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={t("nav.menu")}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
