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
        <a href="#">Home</a>
        <a href="#">Characters</a>
        <a href="#">Technology</a>
        <a href="#">Projects</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
}

export default Navbar;