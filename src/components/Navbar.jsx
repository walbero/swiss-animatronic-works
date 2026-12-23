import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/images/logo.png";
import { CHARACTER_GROUPS } from "../data/character-groups";

export default function Navbar({ compact = false }) {
  const [openLocation, setOpenLocation] = useState(null);
  const menu = useRef(null);
  const location = useLocation();
  const open = openLocation === location.key;

  useEffect(() => {
    if (!open) return;
    const outside = event => { if (!menu.current?.contains(event.target)) setOpenLocation(null); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return <header className={compact ? "navbar navbar--shop" : "navbar"}>
    <Link className="logo" to="/" aria-label="Swiss Animatronic Works – Startseite">
      <img src={logo} alt="Swiss Animatronic Works Logo" />
      <div className="logo-text"><span>SWISS</span><span>ANIMATRONIC WORKS</span></div>
    </Link>
    <nav aria-label="Hauptnavigation">
      <Link to="/">Home</Link>
      <NavLink to="/about">About us</NavLink>
      <NavLink to="/motivation">Meine Motivation</NavLink>
      <div className="nav-characters" ref={menu} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenLocation(null); }} onKeyDown={event => { if (event.key === "Escape") { setOpenLocation(null); menu.current.querySelector(".characters-toggle").focus(); } }}>
        <NavLink to="/shop">Webshop</NavLink>
        <button type="button" className="characters-toggle" aria-label="Figurengruppen anzeigen" aria-expanded={open} aria-controls="characters-submenu" onClick={() => setOpenLocation(open ? null : location.key)}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={open ? "m3 9 4-4 4 4" : "m3 5 4 4 4-4"} /></svg>
        </button>
        <div className="characters-submenu" id="characters-submenu" hidden={!open}>
          {CHARACTER_GROUPS.map(group => <NavLink key={group.id} to={`/shop/${group.id}`}>{group.label}</NavLink>)}
        </div>
      </div>
      <NavLink to="/technology">Technology</NavLink>
      <NavLink to="/software">Software &amp; Entwicklung</NavLink>
      <NavLink to="/projects">Projects</NavLink>
      <a href="https://saw-companion-businessplan.workspace-vo-2075.chatgpt.site/businessplan">Businessplan</a>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  </header>;
}
