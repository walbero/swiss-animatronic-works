import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Technology from "./pages/Technology";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import About from "./pages/About";

function LegacyCharacters() {
  const location = useLocation();
  return <Navigate replace to={{ pathname: location.pathname.replace(/^\/characters/, "/shop"), search: location.search, hash: location.hash }} />;
}

function App() {
  const pathname = useLocation().pathname;
  const isShop = ["shop", "about"].includes(pathname.split("/")[1]);
  return (
    <div className={isShop ? "shop-shell" : undefined}>
      <Navbar compact={isShop} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters/*" element={<LegacyCharacters />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop key={pathname} />} />
        <Route path="/shop/:group" element={<Shop key={pathname} />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
