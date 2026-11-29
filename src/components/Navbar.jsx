import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/images/logo.png";
import { CHARACTER_GROUPS } from "../data/character-groups";

export default function Navbar({ compact = false }) {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    if (!open) return;
    const outside = event => { if (!menu.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return <header className={compact ? "navbar navbar--shop" : "navbar"}>
    <Link className="logo" to="/" aria-label="Swiss Animatronic Works – Startseite">
      <img src={logo} alt="Swiss Animatronic Works Logo" />
      <div className="logo-text"><h1>SWISS</h1><h2>ANIMATRONIC WORKS</h2></div>
    </Link>
    <nav aria-label="Hauptnavigation">
      <Link to="/">Home</Link>
      <div className="nav-characters" ref={menu} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} onKeyDown={event => { if (event.key === "Escape") { setOpen(false); menu.current.querySelector(".characters-toggle").focus(); } }}>
        <NavLink to="/characters">Characters</NavLink>
        <button type="button" className="characters-toggle" aria-label="Figurengruppen anzeigen" aria-expanded={open} aria-controls="characters-submenu" onClick={() => setOpen(value => !value)}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={open ? "m3 9 4-4 4 4" : "m3 5 4 4 4-4"} /></svg>
        </button>
        <div className="characters-submenu" id="characters-submenu" hidden={!open}>
          {CHARACTER_GROUPS.map(group => <NavLink key={group.id} to={`/characters/${group.id}`}>{group.label}</NavLink>)}
        </div>
      </div>
      <NavLink to="/shop">Webshop</NavLink>
      <Link to="/technology">Technology</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  </header>;
}
