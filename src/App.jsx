import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Characters from "./pages/Characters";
import Technology from "./pages/Technology";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";

function App() {
  const isShop = useLocation().pathname.replace(/\/$/, "") === "/shop";
  return (
    <div className={isShop ? "shop-shell" : undefined}>
      <Navbar compact={isShop} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
