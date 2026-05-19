import { useTranslation } from "react-i18next";
import case1 from "../../assets/after/case1.jpg";
import case2 from "../../assets/after/case2.jpg";

function BeforeAndAfter() {
  const { t } = useTranslation();

  const cases = [
    {
      img: case1,
      desc: t("case1_desc"),
    },
    {
      img: case2,
      desc: t("case2_desc"),
    },
  ];

  return (
    <section className="before-section ">

      {/* Header */}
      <div className="section-header text-center py-5">
        <span className="mini-title">{t("bef_small")}</span>
        <h2 className="main-title">{t("bef_title")}</h2>
        <p className="desc">{t("bef_desc")}</p>
      </div>

      {/* Cards */}
      <div className="container">
        <div className="row custom-row">
          {cases.map((item, index) => (
            <div className="col-md-6 mb-4 " key={index}>
              <div className="case-card">

                {/* الصورة */}
                <div className="image-wrapper">
                  <img src={item.img} alt="case" />
                </div>

                {/* الوصف */}
                <div className="case-desc py-3">
                  <p className="mp-5">{item.desc}</p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}

export default BeforeAndAfter