import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./Pages/Home";
import Fico from "./Pages/Fico";
import { useEffect, useState } from "react";
import loadingGif from "./Image/bookAnimation.gif";

function App() {
  const location = useLocation();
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
          <TitleUpdater />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Fico" element={<Fico />} />
          </Routes>
          <Footer />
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
    };

    document.title =
      routeTitleMap[location.pathname] || "Daksha Skill Development";
  }, [location.pathname]);

  return null;
}

export default App;
