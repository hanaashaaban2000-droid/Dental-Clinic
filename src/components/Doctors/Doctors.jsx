

import './Doctors.css';
import { useTranslation } from 'react-i18next';
import { useRef, useEffect, useState } from 'react';

// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';

import { Navigation, Autoplay } from 'swiper/modules';
import {  FaFacebookF, FaInstagram } from "react-icons/fa";

// صور
import docc1 from '../../assets/doctors/docc1.jpg';
import docc2 from '../../assets/doctors/docc2.jpg';
import docc3 from '../../assets/doctors/docc3.jpg';
import docc4 from '../../assets/doctors/docc4.jpg';
import docc5 from '../../assets/doctors/docc5.jpg';
import docc6 from '../../assets/doctors/docc6.jpg';
import docc7 from '../../assets/doctors/docc7.jpg';
function Doctors() {
  const { t, i18n } = useTranslation();

  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const doctors = [
  {
    img: docc1,
    name: t('doc1_name'),
    desc: t('doc1_desc'),
    facebook: 'https://facebook.com/doc1',
    instagram: 'https://instagram.com/doc1',
     whatsapp:'https://wa.me/201021223975',
  },
  {
    img: docc2,
    name: t('doc2_name'),
    desc: t('doc2_desc'),
    facebook: 'https://facebook.com/doc2',
    instagram: 'https://instagram.com/doc2',
     whatsapp:'https://wa.me/201111002583',
  },
  {
    img: docc3,
    name: t('doc3_name'),
    desc: t('doc3_desc'),
    facebook: 'https://facebook.com/doc3',
    instagram: 'https://instagram.com/doc3',
     whatsapp:'https://wa.me/201021223975',
  },
  {
    img: docc4,
    name: t('doc4_name'),
    desc: t('doc4_desc'),
    facebook: 'https://facebook.com/doc4',
    instagram: 'https://instagram.com/doc4',
     whatsapp:'https://wa.me/201021223975',
  },
  {
    img: docc5,
    name: t('doc5_name'),
    desc: t('doc5_desc'),
    facebook: 'https://facebook.com/doc5',
    instagram: 'https://instagram.com/doc5',
    whatsapp:'https://wa.me/201021223975'
  },
   {
    img: docc6,
    name: t('doc6_name'),
    desc: t('doc6_desc'),
    facebook: 'https://facebook.com/doc6',
    instagram: 'https://instagram.com/doc6',
     whatsapp:'https://wa.me/201021223975',
  },
  {
    img: docc7,
    name: t('doc7_name'),
    desc: t('doc7_desc'),
    facebook: 'https://facebook.com/doc7',
    instagram: 'https://instagram.com/doc7',
    whatsapp:'https://wa.me/201021223975'
  },
];


  useEffect(() => {
    if (swiperRef.current?.swiper) {
      swiperRef.current.swiper.update();
    }
  }, [i18n.language]);

  return (
    <section className="doctors container ">

      <div className="text-center mb-4">
        <h2>{t("doctors_title")}</h2>
        <p>{t("doctors_desc")}</p>
      </div>

      <Swiper
        ref={swiperRef}
        key={i18n.language + '-doctors'}
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        navigation={{
          prevEl: '.prev',
          nextEl: '.next',
        }}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
        }}
      >
        {doctors.map((doct, index) => (
          <SwiperSlide key={index}>
            <div className="doctor-card">
              <img src={doct.img} alt={doct.name} />
              <h5>{doct.name}</h5>
              <p>{doct.desc}</p>

              <a
                className="btn btn-primary"
                href={doct.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("book_now")} →
              </a>
 <div className="doctor-footer">

  <div className="social-links">
    <a href={doct.facebook} target="_blank" rel="noreferrer">
      <FaFacebookF />
    </a>

    <a href={doct.instagram} target="_blank" rel="noreferrer">
      <FaInstagram />
    </a>
  </div>

  <span className="doctor-number">
    {index + 1}/{doctors.length}
  </span>

</div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* الأسهم + الكاونتر */}
      <div className="custom-nav">
        <button className="prev">←</button>

        <span className="counter">
          {activeIndex + 1} / {doctors.length}
        </span>

        <button className="next">→</button>
      </div>

    </section>
  );
}

export default Doctors;

