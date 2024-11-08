import { Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./Pages/Home";
import Fico from "./Pages/Fico";

function App() {
  return (
    <div className="App overflow-x-hidden min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Fico" element={<Fico />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
