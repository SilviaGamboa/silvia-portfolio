import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Silvia Gamboa Madrigal · {t("footer.made")}
      </p>
    </footer>
  );
}

export default Footer;
