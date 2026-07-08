import heroBackground from "../assets/images/hero-background.png.png";
import CharacterCarousel from "./CharacterCarousel";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.8)), url(${heroBackground})`,
      }}
    >
      <div className="hero-content">
        <CharacterCarousel />

        <h1>
          Living figures.
          <br />
          Real emotions.
        </h1>

        <button>
          Discover our Characters
        </button>
      </div>
    </section>
  );
}

export default Hero;