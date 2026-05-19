


import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";
import './Header.css';
import logo from '../../assets/tooth.png';
import { useTranslation } from 'react-i18next';

function Header() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  };

  return (
    <nav className="navbar-custom bg-primary container">
      <div className="container nav-container">

        {/* RIGHT SIDE (LOGO + LINKS) */}
        <div className="nav-right">
          <NavLink to="/" className="logo-box">
            <img src={logo} alt="logo" />
            <span>{t("clinic")}</span>
          </NavLink>

          <ul className="nav-links">
            <li><NavLink to="/">{t("home")}</NavLink></li>
            <li><NavLink to="/about">{t("about")}</NavLink></li>
            <li><NavLink to="/before-after">{t("before_after")}</NavLink></li>
            <li><NavLink to="/doctors">{t("doctors") }</NavLink></li>
          </ul>
        </div>

        {/* LEFT SIDE (BUTTONS) */}
        <div className="nav-left">

          {/* Language */}
          <div className="lang-switch">
            <button className="btn11" onClick={() => changeLanguage("ar")}>AR</button>
            <button className="btn12" onClick={() => changeLanguage("en")}>EN</button>
          </div>

          {/* Contact */}
          <a href="tel:01000000000" className="contact-btn">
            {t("call_now") || "اتصل الآن"}
          </a>

          {/* Book */}
          <Link to="/booking" className="book-btn">
            {t("book_now") || "حجز موعد"}
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Header;