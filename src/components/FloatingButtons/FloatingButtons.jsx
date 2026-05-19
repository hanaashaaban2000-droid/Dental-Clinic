import './FloatingButtons.css';
import { useEffect, useState } from 'react';

// icons
import { FaWhatsapp, FaPhoneAlt, FaArrowUp } from 'react-icons/fa';

function FloatingButtons() {

  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {show && (
        <>
          {/* زرار لفوق */}
          <button className="scroll-top" onClick={scrollToTop}>
            <FaArrowUp />
          </button>

          {/* أيقونات */}
          <div className="contact-icons">

            <a href="tel:01000000000" className="icon phone">
              <FaPhoneAlt />
            </a>

            <a href="https://wa.me/201021223975" className="icon whatsapp">
              <FaWhatsapp />
            </a>

          </div>
        </>
      )}
    </>
  );
}

export default FloatingButtons;