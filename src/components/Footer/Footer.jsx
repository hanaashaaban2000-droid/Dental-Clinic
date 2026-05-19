import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Footer.css";
import { FaWhatsapp, FaFacebookF, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer ">
      <div className="container">

        {/* Left */}
        <div className="footer-left">
          <h2>H Dental Clinics</h2>
          <p>{t("footer_desc")}</p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h4>{t("quick_links")}</h4>
          <ul>
            <li><Link to="/">{t("home")}</Link></li>
            <li><Link to="/about">{t("about")}</Link></li>
            <li><Link to="/before">{t("before_after")}</Link></li>
            <li><Link to="/doctors">{t("doctors")}</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div className="footer-social">
          <h4>{t("social")}</h4>
           <div className="icons">
  <a href="https://wa.me/201021223975" target="_blank" rel="noreferrer">
    <FaWhatsapp />
  </a>

  <a href="https://facebook.com" target="_blank" rel="noreferrer">
    <FaFacebookF />
  </a>

  <a href="https://instagram.com" target="_blank" rel="noreferrer">
    <FaInstagram />
  </a>
</div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 H Dental Clinics</p>
        <span>{t("rights")}</span>
      </div>
     
    </footer>
  );
};

export default Footer;