import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">
        <img src={logo} alt="Swiss Animatronic Works Logo" />

        <div className="logo-text">
          <h1>SWISS</h1>
          <h2>ANIMATRONIC WORKS</h2>
        </div>
      </div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/characters">Characters</Link>
        <a href="/builder/drache/">Drachen-Builder</a>
        <Link to="/technology">Technology</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Navbar;
