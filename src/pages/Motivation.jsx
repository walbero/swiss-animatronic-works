import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import morpho from '../assets/shop/chrom-morpho-cutout.png';
import signature from '../assets/signature/daniel-walser-white.svg';
import './Shop.css';
import './Motivation.css';

export default function Motivation() {
  useEffect(() => {
    const previousTitle = document.title, previousLanguage = document.documentElement.lang;
    document.title = 'Meine Motivation · Swiss Animatronic Works';
    document.documentElement.lang = 'de-CH';
    window.scrollTo(0, 0);
    return () => { document.title = previousTitle; document.documentElement.lang = previousLanguage; };
  }, []);

  return <main className="motivation-page">
    <header className="motivation-hero">
      <div className="motivation-hero-copy">
        <p className="motivation-eyebrow">Meine Motivation · Daniel Walser</p>
        <h1>Figuren <span>Leben geben.</span></h1>
        <p className="motivation-lead">Mich fasziniert das Zusammenspiel von Gestalt und Bewegung. Ich möchte erleben und verstehen, wie eine Figur sich bewegt, ihren Körper im Raum trägt und sich fortbewegt – wie sie den Eindruck von Leben gewinnt.</p>
        <p className="motivation-intro">Diese Faszination für Leben, Bewegung und Lokomotion ist mein persönlicher Antrieb hinter Swiss Animatronic Works.</p>
      </div>
      <figure className="motivation-character">
        <img src={morpho} alt="Morpho · digitale SAW-Charakterstudie" width="941" height="1636" fetchPriority="high"/>
        <figcaption>Digitale Morpho-Konzeptdarstellung</figcaption>
      </figure>
    </header>

    <article className="motivation-essay" aria-label="Warum ich diese Figuren erschaffe">
      <section className="motivation-section">
        <p className="motivation-section-label">Gestalt und Bewegung</p>
        <div>
          <h2>Eine Figur als Ganzes begreifen.</h2>
          <p>Wenn ich eine Figur betrachte oder gestalte, beschäftigt mich ihr ganzes Wesen: ihre Form, ihre Haltung, ihr Ausdruck und die Art, wie sie sich bewegt. Wie dreht sie ihren Kopf? Wie verlagert sie ihr Gewicht? Wie beginnt eine Bewegung, und wie klingt sie wieder ab?</p>
          <p>Ich möchte herausfinden, wie diese Einzelheiten zusammenpassen. Ein Blick, eine Geste oder eine kleine Veränderung der Haltung können für mich den entscheidenden Unterschied ausmachen. Genau diesen Ausdruck möchte ich gestalten und an meinen eigenen Figuren erleben.</p>
        </div>
      </section>

      <section className="motivation-section">
        <p className="motivation-section-label">Lokomotion</p>
        <div>
          <h2>Fortbewegung verstehen und erleben.</h2>
          <p>Besonders fasziniert mich die Lokomotion – die Fortbewegung einer Figur als ganzer Körper. Mich beschäftigen das Zusammenspiel von Haltung, Gleichgewicht und Bewegungsabläufen sowie die Frage, wie daraus ein überzeugender Schritt oder ein charakteristischer Gang entstehen kann.</p>
          <p>Ich möchte solche Bewegungen beobachten, verstehen, konstruieren und am realen Aufbau erproben. Darin liegt für mich ein wesentlicher Reiz dieser Arbeit: Eine Vorstellung bekommt eine körperliche Form und beginnt, sich im Raum zu bewegen.</p>
        </div>
      </section>

      <section className="motivation-section">
        <p className="motivation-section-label">Ausdruck und Charakter</p>
        <div>
          <h2>Der Moment, in dem sie lebendig wirkt.</h2>
          <p>Gestaltung, Mechanik und Steuerung gehören für mich zusammen. Ich möchte Figuren erschaffen, deren Bewegungen zu ihrem Aussehen und ihrem Charakter passen: mit eigenen Gesten, kleinen Eigenheiten und einem wiedererkennbaren Ausdruck.</p>
          <p>Wenn ich davon spreche, einer Figur Leben zu geben, meine ich diesen gestalteten Eindruck von Lebendigkeit. Gerade das Wissen um Material, Gelenke, Motoren und Elektronik macht den schöpferischen Prozess für mich so faszinierend.</p>
        </div>
      </section>

      <section className="motivation-section">
        <p className="motivation-section-label">Eigene Werkzeuge</p>
        <div>
          <h2>Auch die Werkzeuge gestalte ich selbst.</h2>
          <p>Zu dieser Arbeit gehört für mich auch die Entwicklung eigener Software. Mit dem SAW Builder, der Virtuellen Werkstatt und dem geplanten SAW FaceLab mit Secondface möchte ich Gestaltung, Konstruktion und Erprobung enger miteinander verbinden. Die Programme entstehen aus meinen Ideen und den Fragen, die sich bei der Arbeit an meinen Figuren stellen – mit KI-Unterstützung in der Umsetzung.</p>
          <p><Link className="motivation-software-link" to="/software">Meine Softwareprojekte kennenlernen</Link></p>
        </div>
      </section>

      <blockquote className="motivation-pullquote">
        <p>Ich möchte noch viele dieser kleinen Strolche erschaffen.</p>
      </blockquote>

      <section className="motivation-section">
        <p className="motivation-section-label">Weitergeben und weiterentwickeln</p>
        <div>
          <h2>Aus Faszination soll etwas entstehen.</h2>
          <p>Ich möchte diese Freude am Erschaffen mit anderen teilen. Meine Figuren sollen Menschen zum Staunen und Schmunzeln bringen, Neugier wecken und Begegnungen ermöglichen.</p>
          <p>Ich möchte von dieser Arbeit auch gut leben können. Ein wirtschaftlich gesundes Unternehmen soll mir die Freiheit geben, Zeit in Gestaltung und Entwicklung zu investieren, meine Figuren zu verbessern und immer neue Charaktere zu erschaffen.</p>
        </div>
      </section>

      <aside className="motivation-principle" aria-labelledby="motivation-principle-title">
        <p className="motivation-section-label">Mein Massstab</p>
        <h2 id="motivation-principle-title">A Companion, not a Replacement.</h2>
        <p>Meine Figuren sollen eigenständige künstliche Charaktere sein und menschliche Beziehungen bereichern. Menschen entscheiden selbst, ob eine Figur einen Platz in ihrem Leben bekommt. Die erhoffte soziale Wirkung muss sich in der Praxis bewähren und wissenschaftlich überprüfen lassen.</p>
      </aside>

      <footer className="motivation-signoff" aria-label="Persönlicher Abschluss und Unterschrift">
        <p className="motivation-eyebrow">Persönlich verantwortlich</p>
        <div className="motivation-signature-space">
          <img className="motivation-signature" src={signature} alt="Persönliche Unterschrift von Daniel Walser" width="2486" height="414"/>
        </div>
        <p className="motivation-author">Daniel Walser</p>
        <p>Swiss Animatronic Works · Hinwil, Schweiz</p>
        <Link to="/contact">Mit mir Kontakt aufnehmen</Link>
      </footer>
    </article>
  </main>;
}
