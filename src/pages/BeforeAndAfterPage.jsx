
import { useTranslation } from "react-i18next";
import BeforeAndAfter from "../components/BeforeAndAfter/BeforeAndAfter";
import FloatingButtons from "../components/FloatingButtons/FloatingButtons";

const BeforeAndAfterpage = () => {
  const { t } = useTranslation();

  return (
    <>
   
      <BeforeAndAfter />
       <FloatingButtons />
    </>
  );
};

export default BeforeAndAfterpage;