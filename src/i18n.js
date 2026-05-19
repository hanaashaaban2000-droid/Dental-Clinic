



import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      home: "Home",
      about: "about",
      before_after: "before and after",
      doctors: "Doctors",
      clinic: "H Dental Clinic",

      hero_title: "Your smile deserves the best care",
      hero_desc:
        "At V Dental Clinics, we provide the latest dental technologies, a professional team, and a safe comfortable experience",
      hero_btn: "Talk with more than",

      // 👇 الدكاترة
    bef_small: "Before & After",
  bef_title: "Before and After Gallery",
  bef_desc: "Real transformations from our patients. See the difference our care makes.",
  case1_desc: "Correction of a gummy smile with veneers",
  case2_desc: "Root canal treatment and crowns",

     doctors_title: "Specialist doctors... a service you can trust",
doctors_desc: "Rest assured, your oral health is in the hands of seasoned professionals passionate about excellence and your ultimate satisfaction.",
book_now: "Book Appointment",

doc1_name: "Dr.Sarah Ibrahim",
doc1_desc: "Dental Specialist",

doc2_name: "Dr. Yousef Ahmed",
doc2_desc: "Orthodontist",

doc3_name: "Dr. Fatima Hassan",
doc3_desc: "Cosmetic Dentist",

doc4_name: "Dr. Omar Mostafa",
doc4_desc: "Pediatric Dentist",

doc5_name: "Dr.Ahmed Hassan",
doc5_desc: "Surgery Specialist",

doc6_name: "Dr. Amira Hassin",
doc6_desc: "Dental Specialist",

doc7_name: "Dr.Hamza ahmed",
doc7_desc: "Orthodontist",



best_dental_clinic: "Best Dental Doctor",
  about_services_title: "About Services",
  dental_treatment: "Conservative Treatment",
  children_dentistry: "Children Dentistry",
  teeth_whitening: "Teeth Whitening",
  dental_implants: "Dental Implants",
  gum_treatment: "Gum Treatment",
  root_canal: "Root Canal",
  teeth_cleaning: "Teeth Cleaning",
  veneers: "Veneers",
  fillings: "Fillings",
  Hollywood_smile: "Hollywood Smile",
  oral_surgery: "Oral Surgery",
  digital_dentistry: "Digital Dentistry",
  more_about_clinic: "To learn more about our services and treatments, please visit our blog.",
  book: "Book Appointment",
  experience: "Years Experience",
  title1: "Why Choose V Dental Clinics",
          desc1: "We don’t just treat teeth — we create confident, beautiful smiles Our clinic combines advanced technology with expert care to deliver natural, long-lasting results tailored to each patient.",

          hygiene: "Uncompromised Hygiene Standards",
          hygieneDesc:
            "Your health and safety are our top priority. We adhere to the most stringent sterilization protocols and maintain a pristine environment.",

          tech: "Cutting-Edge Dental Technology",
          techDesc:
            "We invest in the latest advancements to provide precise diagnoses, efficient treatments, and superior results.",

            // foooooooooooooooooooooooooooter
  footer_desc: "Redefining dental care with precision, comfort, and lasting results.",
  quick_links: "Quick Links",
  home: "Home",
  about: "About",
  before_after: "Before & After",
  blogs: "Blogs",
  social: "Social",
  rights: "All Rights Reserved.",
 
  
  "goal_title": "We deliver a complete dental experience focused on your comfort and smile health",
  "goal_desc": "At our clinic, we believe that dental care goes beyond treatment — it is a complete experience that starts from the moment you walk in and continues until you achieve the best possible results. Our mission is to provide the highest standards of care through a highly qualified team with extensive experience in all fields of dentistry, supported by the latest technologies to ensure accurate diagnosis and effective treatment.\n\nWe are committed to creating a comfortable and welcoming environment where patients feel relaxed and confident, especially those who may feel anxious about dental visits. Every treatment plan is carefully tailored to meet individual needs, with clear communication at every step to ensure transparency and trust.\n\nOur goal is to be your trusted destination for all your dental needs — from routine check-ups and cleaning to advanced restorative and cosmetic procedures. We are here to help you achieve a healthy, beautiful, and confident smile that lasts."


    },
   
  },

  ar: {
    translation: {
      home: "الرئيسية",
      about:"من نحن",
      before_after: "قبل وبعد",
     doctors: "الأطباء",
      clinic: "عيادة الأسنانH",

      hero_title: "إبتسامتك تستحق أفضل رعاية",
      hero_desc:
        "في V Dental Clinics نقدم لك أحدث تقنيات طب الأسنان، فريق طبي متخصص وتجربة علاج مريحة وآمنة",
      hero_btn: "تحدث مع أكثر من",

      // 👇 الدكاترة
       
  bef_small: "قبل وبعد",
  bef_title: "معرض قبل وبعد",
  bef_desc: "تحولات حقيقية من مرضانا. شاهد الفرق الذي تصنعه رعايتنا.",
  case1_desc: "تصحيح الابتسامة مع عدسات الأسنان",
  case2_desc: "علاج الجذور وتركيب تيجان",
      doctors_title: "اطباء متخصصون ... خدمه يمكنك الوثوق بها",
doctors_desc: "يضم فريق العياده نخبه من اطباء الاسنان المتخصصين في جميع المجالات ويعملون معا لضمان افضل خطه علاجيه لكل حاله",
book_now: "احجز موعد",

doc1_name: "د.سارة ابراهيم",
doc1_desc: "أخصائي أسنان",

doc2_name:"د. يوسف احمد",
doc2_desc: "تقويم الأسنان",

doc3_name: "د.فاطمة حسن",
doc3_desc: "تجميل الأسنان",

doc4_name: "د. عمر مصطفي",
doc4_desc: "أسنان أطفال",

doc5_name: "د. احمد حسن",
doc5_desc: "جراحة الفم",
        
      
doc6_name: "د.أميرة حسين",
doc6_desc: "أخصائي أسنان",

doc7_name: "د.حمزه احمد",
doc7_desc: "تقويم الأسنان",

         "best_dental_clinic": "أفضل طبيب أسنان",
  about_services_title: "حول الخدمات",
  dental_treatment: "العلاج التحفظي",
  children_dentistry: "طب أسنان الأطفال",
  teeth_whitening: "تبييض الأسنان",
  dental_implants: "زراعة الأسنان",
  gum_treatment: "علاجات اللثة",
  root_canal: "علاج الجذور",
  teeth_cleaning: "تنظيف الأسنان",
  veneers: "عدسات الأسنان",
  fillings: "حشوات الفم",
  Hollywood_smile: "ابتسامة هوليوود",
  oral_surgery: "جراحات الفم",
  digital_dentistry: "طب الأسنان الرقمي",
  more_about_clinic: "لمعرفة المزيد عن خدماتنا وتجارب العلاج، برجاء زيارة مدونتنا.",
  book: "احجز موعد",
  experience: "سنة خبرة",

  // ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ
  title1: "لماذا تختار عيادات H",
          desc1: " نحن لا نقدم علاجًا للأسنان فقط، بل نمنحك تجربة متكاملة من الراحة والجمال والثقة.نستخدم أحدث التقنيات وأجود المواد لضمان نتائج طبيعية تدوم طويلاً، مع فريق طبي متخصص يهتم بأدق التفاصيل",

          hygiene: "أعلى معايير التعقيم",
          hygieneDesc:
            "صحتك وسلامتك أولويتنا. نلتزم بأعلى معايير التعقيم ونحافظ على بيئة نظيفة وآمنة.",

          tech: "أحدث تقنيات الأسنان",
          techDesc:
            "نستخدم أحدث التقنيات لتقديم تشخيص دقيق وعلاج فعال ونتائج ممتازة.",
            // /////////
            "footer_desc": "إعادة تعريف رعاية الأسنان بدقة وراحة ونتائج تدوم.",
  quick_links: "روابط سريعة",
  home: "الرئيسية",
  about: "من نحن",
  before_after: "قبل وبعد",
  blogs: "المقالات",
  social: "التواصل",
  rights: "جميع الحقوق محفوظة©",
  "goal_title": "نقدم تجربة متكاملة في طب الأسنان تركز على راحتك وصحة ابتسامتك",
  "goal_desc": "في عيادتنا، نؤمن أن العناية بالأسنان لا تقتصر فقط على العلاج، بل هي تجربة متكاملة تبدأ من لحظة دخولك وحتى تحقيق أفضل النتائج. نسعى لتقديم أعلى مستويات الرعاية الطبية من خلال فريق متخصص يمتلك خبرة واسعة في مختلف مجالات طب الأسنان، مع استخدام أحدث الأجهزة والتقنيات لضمان دقة التشخيص وجودة العلاج.\n\nنحرص على توفير بيئة مريحة وآمنة تساعدك على الشعور بالاطمئنان، خاصةً لمن يعانون من القلق أو الخوف من زيارة طبيب الأسنان. كما نهتم بتقديم خطط علاجية مخصصة تناسب كل حالة على حدة، مع شرح واضح لكل خطوة لضمان راحتك وثقتك الكاملة.\n\nهدفنا هو أن نكون وجهتك الأولى لكل ما يخص صحة وجمال أسنانك، من الفحص الدوري والتنظيف، إلى التركيبات والتجميل وعلاج الجذور. نحن هنا لنمنحك ابتسامة صحية، جذابة، تدوم طويلًا وتعكس ثقتك بنفسك."
  
  

        

    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "ar",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  },
 
});

export default i18n;




// AR
