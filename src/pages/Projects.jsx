import { Link } from "react-router-dom";

function Projects() {
  return (
    <main className="shop-page projects-page">
      <header className="shop-intro"><div><p className="shop-eyebrow">Swiss Animatronic Works · Projects</p><h1>Von der Idee<em>zur eigenen Figur.</em></h1></div><p className="shop-intro-copy">Charaktere für Museen, Bildung und Unterhaltung.</p></header>
      <section className="projects-entry"><div><p className="shop-eyebrow">Eigene Entwicklung · 2020–2022</p><h2>Ein Blick in die Werkstatt.</h2><p>Die ersten Kopfprototypen, Formenbau und Mechanik: Entdecke die dokumentierten Entwicklungsschritte unserer Figuren.</p><Link className="shop-contact-action" to="/technology">Entwicklung entdecken</Link></div><Link to="/technology" aria-label="Werkstattentwicklung unter Technik ansehen"><img src="/media/technik/20220408_170059.jpg" alt="Kopfmechanik und Schalen auf der Werkbank"/></Link></section>
    </main>
  );
}

export default Projects;
