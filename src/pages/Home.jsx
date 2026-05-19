import About from "../components/AboutDentalClinic/About";
import Contacts from "../components/Contact/Contact";
import Doctors from "../components/Doctors/Doctors";
import FloatingButtons from "../components/FloatingButtons/FloatingButtons";
import Goals from "../components/Goals/Goals";
import Hero from "../components/Hero/Hero";
import BeforeAndAfter from "./BeforeAndAfterPage";

const Home = () => {
  return (
    <>
      <Hero/>
      <FloatingButtons />
      <Doctors />
      <About />
      <Goals />
    
      <Contacts />
    </>
  );
};

export default Home;