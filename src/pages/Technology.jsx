import bg from "../assets/images/backgrounds/characters-bg.jpg";

function Technology() {
  return (
    <section
      className="subpage"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="subpage-content">
        <h1>Technology</h1>
        <p>Discover the engineering behind our animatronic figures.</p>
      </div>
    </section>
  );
}

export default Technology;