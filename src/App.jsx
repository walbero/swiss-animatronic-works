import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Technology from "./pages/Technology";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Motivation from "./pages/Motivation";
import Research from "./pages/Research";
import Software from "./pages/Software";
import { useEffect } from "react";

const businessplanUrl = "https://saw-companion-businessplan.workspace-vo-2075.chatgpt.site/businessplan";
function BusinessplanLink() {
  useEffect(() => { window.location.replace(businessplanUrl); }, []);
  return <main className="subpage"><h1>Businessplan</h1><p>Der geschützte Arbeitsbereich wird geöffnet.</p><a href={businessplanUrl}>Businessplan öffnen</a></main>;
}

function LegacyCharacters() {
  const location = useLocation();
  return <Navigate replace to={{ pathname: location.pathname.replace(/^\/characters/, "/shop"), search: location.search, hash: location.hash }} />;
}

function App() {
  const pathname = useLocation().pathname;
  const isHome = pathname === "/";
  return (
    <div className={isHome ? "home-shell" : pathname === "/motivation" ? "shop-shell motivation-shell" : pathname === "/software" ? "shop-shell software-shell" : "shop-shell"}>
      <Navbar compact />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters/*" element={<LegacyCharacters />} />
        <Route path="/about" element={<About />} />
        <Route path="/motivation" element={<Motivation />} />
        <Route path="/shop" element={<Shop key={pathname} />} />
        <Route path="/shop/:group" element={<Shop key={pathname} />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/software" element={<Software />} />
        <Route path="/eigene-recherche" element={<Research />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/businessplan" element={<BusinessplanLink />} />
      </Routes>
    </div>
  );
}

export default App;
