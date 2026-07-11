import bg from "../assets/images/backgrounds/characters-bg.jpg";

function Characters() {
  return (
    <section
      className="characters-page"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <div className="overlay">
        <h1>Characters</h1>

        <p>Meet our lifelike animatronic characters.</p>
      </div>
    </section>
  );
}

export default Characters;