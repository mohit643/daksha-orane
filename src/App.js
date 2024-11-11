import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./Pages/Home";
import Fico from "./Pages/Fico";
import { useEffect, useState } from "react";
import loadingGif from "./Image/bookAnimation.gif";
import HumanResource from "./Pages/HumanResource";
import Sales from "./Pages/Sales";
import Procurement from "./Pages/Procurement";
import { Button } from "antd";
import RegsitrationModal from "./components/Modals/RegsitrationModal";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  const location = useLocation();
  const [openModal, setOpenModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [location]);

  useEffect(() => {
    AOS.init({
      // Global settings:
      disable: false, // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
      startEvent: "DOMContentLoaded", // name of the event dispatched on the document, that AOS should initialize on
      initClassName: "aos-init", // class applied after initialization
      animatedClassName: "aos-animate", // class applied on animation
      useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
      disableMutationObserver: false, // disables automatic mutations' detections (advanced)
      debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
      throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)

      // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
      offset: 120, // offset (in px) from the original trigger point
      delay: 0, // values from 0 to 3000, with step 50ms
      duration: 1000, // values from 0 to 3000, with step 50ms
      easing: "ease", // default easing for AOS animations
      once: false, // whether animation should happen only once - while scrolling down
      mirror: false, // whether elements should animate out while scrolling past them
      anchorPlacement: "top-bottom", // defines which position of the element regarding to window should trigger the animation
    });
  }, []);

  return (
    <div className="App overflow-x-hidden min-h-screen">
      {isLoading ? (
        <div className="flex items-center justify-center min-h-screen">
          <img src={loadingGif} alt="Loading..." />
        </div>
      ) : (
        <>
          <Header />
          <TitleUpdater />
          <div className="inline md:hidden">
            <Button
              type="primary"
              onClick={() => setOpenModal(true)}
              className=" z-20 fixed bottom-10 right-0 mr-[-1rem] py-6 max-w-[8rem] text-wrap"
            >
              Register For Webinar
            </Button>
          </div>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Fico" element={<Fico />} />
            <Route path="/HumanResource" element={<HumanResource />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/procurement" element={<Procurement />} />
          </Routes>
          <Footer />

          <RegsitrationModal
            openModal={openModal}
            setOpenModal={setOpenModal}
          />
        </>
      )}
    </div>
  );
}

function TitleUpdater() {
  const location = useLocation();

  useEffect(() => {
    const routeTitleMap = {
      "/": "Daksha Skill Development - Home",
      "/fico": "Fico - Daksha Skill Development",
      "/humanResource": "SAP SuccessFactors - Daksha Skill Development",
      "/sales": "Sales Mastery - Daksha Skill Development",
      "/procurement": "Supply Chain Revolution - Daksha Skill Development",
    };

    document.title =
      routeTitleMap[location.pathname] || "Daksha Skill Development";
  }, [location.pathname]);

  return null;
}

export default App;
