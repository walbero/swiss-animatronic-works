import { Link, NavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";

function Navbar({ compact = false }) {
  return (
    <header className={compact ? "navbar navbar--shop" : "navbar"}>
      <Link className="logo" to="/" aria-label="Swiss Animatronic Works – Startseite">
        <img src={logo} alt="Swiss Animatronic Works Logo" />

        <div className="logo-text">
          <h1>SWISS</h1>
          <h2>ANIMATRONIC WORKS</h2>
        </div>
      </Link>

      <nav aria-label="Hauptnavigation">
        <Link to="/">Home</Link>
        <NavLink to="/characters">Characters</NavLink>
        <NavLink to="/shop">Webshop</NavLink>
        <Link to="/technology">Technology</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Navbar;
