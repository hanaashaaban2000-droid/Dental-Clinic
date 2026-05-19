

import React from "react";
import { useTranslation } from "react-i18next";
import "./About.css";
// import imge10 from "../../assets/imge10.jpg"
import cont from "../../assets/doctors/cont.jpg"
const About = () => {
  const { t } = useTranslation();

  return (
    <section className="clinic-section py-5">
      <div className="container">
        <div className="row align-items-center g-5">

          <div className="col-lg-6 text-center position-relative">

            <div className="team-wrapper">
              <img src={cont} className="img-fluid team-img" alt="Doctors Team" />
            </div>

            <div className="experience-badge">
              <span>+20</span>
              <small>{t("experience")}</small>
            </div>

            {/* <div className="brand mt-3">
  
            </div> */}

          </div>         

          <div className="col-lg-6">

            <p className="sub-title">{t("best_dental_clinic")}</p>
            <h2 className="main-title">{t("about_services_title")}</h2>

            <div className="row mt-4">

              <div className="col-md-6">
                <ul className="service-list">
                  <li>✔ {t("dental_treatment")}</li>
                  <li>✔ {t("children_dentistry")}</li>
                  <li>✔ {t("teeth_whitening")}</li>
                  <li>✔ {t("dental_implants")}</li>
                  <li>✔ {t("gum_treatment")}</li>
                  <li>✔ {t("root_canal")}</li>
                </ul>
              </div>

              <div className="col-md-6">
                <ul className="service-list">
                  <li>✔ {t("teeth_cleaning")}</li>
                  <li>✔ {t("veneers")}</li>
                  <li>✔ {t("fillings")}</li>
                  <li>✔ {t("Hollywood_smile")}</li>
                  <li>✔ {t("oral_surgery")}</li>
                  <li>✔ {t("digital_dentistry")}</li>
                </ul>
              </div>

            </div>

            <p className="mt-4 small text-muted">
              {t("more_about_clinic")}
            </p>

          <a
              
  className="btn btn-primary btn-about "
  href="https://wa.me/201234567890"
  target="_blank"
  rel="noopener noreferrer"
>
  {t("book_now")} →
</a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;