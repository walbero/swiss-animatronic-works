import bg from "../assets/images/backgrounds/characters-bg.jpg";

function Projects() {
  return (
    <section
      className="subpage"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="subpage-content">
        <h1>Projects</h1>
        <p>Explore our work for museums, education and entertainment.</p>
      </div>
    </section>
  );
}

export default Projects;