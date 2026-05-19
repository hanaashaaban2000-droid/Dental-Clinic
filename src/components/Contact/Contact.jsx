import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import "./Contact.css"
import img9 from "../../assets/img9.jpg"
import img7 from "../../assets/img7.jpg"
import img8 from "../../assets/img8.jpg"
import img6 from "../../assets/img6.jpg"

import logoo from "../../assets/logoo.jpg"
import logooo from "../../assets/logooo.jpg"
const Contacts = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState(1);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="why">
      <div className="container">

        {/* LEFT */}
        <div className="left">
          <h2>{t("title1")}</h2>
          <p>{t("desc1")}</p>

          {/* Item 1 */}
          <div className={`item ${active === 1 ? "active" : ""}`}>
            <div className="header1 bg-primary" onClick={() => toggle(1)}>
              <span>{t("hygiene")}</span>
              <div className="icon">{active === 1 ? "-" : "+"}</div>
            </div>

            {active === 1 && (
              <div className="content">
                <p>{t("hygieneDesc")}</p>
             <img src={logooo} alt="dental clinic" />
              </div>
            )}
          </div>

          {/* Item 2 */}
          <div className={`item ${active === 2 ? "active" : ""}`}>
            <div className="header1 bg-primary" onClick={() => toggle(2)}>
              <span>{t("tech")}</span>
              <div className="icon">{active === 2 ? "-" : "+"}</div>
            </div>

            {active === 2 && (
              <div className="content">
                <p>{t("techDesc")}</p>
                <img src={logoo} alt="dental clinic" />
              </div>
            )}
          </div>

        </div>

        {/* RIGHT IMAGES */}
        <div className="right">
          <img src={img9} />
          <img src={img6}  />
          <img src={img8}  />
          <img src={img7}  />
        </div>

      </div>
    </section>
  );
};

export default Contacts;