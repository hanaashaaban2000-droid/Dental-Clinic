import './Hero.css';
import heroImg from '../../assets/hero.jpg';
import img1 from '../../assets/img1.jpg';
import img2 from '../../assets/img2.jpg';
import img3 from '../../assets/img3.jpg';
import { useTranslation } from 'react-i18next';

function Hero() {

  const { t } = useTranslation();

  return (
    <section className="hero container ">

      <div className="row align-items-center">

        {/* الصور */}
        <div className="col-lg-6">
          <div className="hero-images">
            <img src={heroImg} alt="" className="main-img" />

            <div className="small-images">
              <img src={img1} alt="" />
              <img src={img2} alt="" />
              <img src={img3} alt="" />
            </div>
          </div>
        </div>

        {/* النص */}
        <div className="col-lg-6 hero-text">
          <h1>{t("hero_title")}</h1>

          <p>
            {t("hero_desc")}
          </p>

          <button className="btn btn-primary hero-btn">
            {t("hero_btn")}  
            <span className='btn1'>30</span>
          </button>
        </div>

      </div>

    </section>
  );
}

export default Hero;