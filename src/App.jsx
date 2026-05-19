// import { useEffect } from 'react'
// import './App.css'
// import Header from './components/Header/Header'
// import Hero from './components/Hero/Hero'
// import FloatingButtons from './components/FloatingButtons/FloatingButtons'
// import Doctors from './components/Doctors/Doctors'
// import i18n from './i18n' // ✅ مهم
// import AbutDentalClinic from './components/AboutDentalClinic/AboutDentalClinic'
// import Contacts from './components/Contact/Contact'

// function App() {

//   useEffect(() => {
//     document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
//   }, [i18n.language]);

//   return (
//     <>
//       <Header />
//       <Hero />
//       <FloatingButtons />
//       <Doctors />
//       <AbutDentalClinic />
//       <Contacts/>

//     </>
//   )
// }

// export default App;


// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Header from "./components/Header/Header"

// function App() {
//   return (
//     <Router>
//       <Header/>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         {/* <Route path="/about" element={<About />} /> */}
//         {/* زودي باقي الصفحات */}
//       </Routes>

//       <Footer />
//     </Router>
//   );
// }

// export default App



import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css';
import Header from './components/Header/Header';
import i18n from './i18n';

// pages
import Home from './pages/Home';

import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import DoctorsPage from './pages/DoctorsPage';
import Footer from './components/Footer/Footer';
import BeforeAndAfterpage from './pages/BeforeAndAfterPage';

function App() {

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<DoctorsPage/>} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
         <Route path="/before-after" element={<BeforeAndAfterpage />} />
      </Routes>
    
      <Footer/>
    </BrowserRouter>
  );
}

export default App;