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

  return (
    <div className="App overflow-x-hidden min-h-screen">
      {isLoading ? (
        <div className="flex items-center justify-center min-h-screen">
          <img src={loadingGif} alt="Loading..." />
        </div>
      ) : (
        <>
          <Header />
          <div className="inline md:hidden">
            <Button
              type="primary"
              onClick={() => setOpenModal(true)}
              className=" z-20 fixed bottom-10 right-0 mr-[-1rem] py-6 max-w-[8rem] text-wrap"
            >
              Register For Webinar
            </Button>
          </div>

          <TitleUpdater />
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
