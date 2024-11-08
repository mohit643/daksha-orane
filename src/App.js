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
    setIsLoading(true); // Set loading to true on each route change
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

export default App;
