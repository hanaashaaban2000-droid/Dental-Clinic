
import { useTranslation } from "react-i18next";
import "./Goals.css";
import img4 from '../../assets/img4.jpg';


function Goals(){
    const {t}= useTranslation()


    return (
        <>
       <section className="goal-section">
  <div className="container">
    <div className="row align-items-center">

      {/* النص */}
      <div className="col-lg-6 col-12 goal-content">
        <span className="goal-tag">Dental Care</span>

        <h2>{t("goal_title")}</h2>

        <p>{t("goal_desc")}</p>

        <button className="goal-btn bg-primary">
          {t("book_now") || "احجز الآن"}
        </button>
        
      </div>

      {/* الصورة */}
      <div className="col-lg-6 col-12 d-flex justify-content-center">
        <div className="goal-img-wrapper">
          <img src={img4} alt="clinic" />
        </div>
      </div>

    </div>
  </div>
</section>
        
        </>
    )
}

export default Goals;