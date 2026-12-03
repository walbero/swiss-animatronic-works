import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function About() {
  const [isPlaying, setIsPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const previousTitle = document.title, previousLanguage = document.documentElement.lang;
    document.title = "About us · Swiss Animatronic Works";
    document.documentElement.lang = "de-CH";
    window.scrollTo(0, 0);
    return () => { document.title = previousTitle; document.documentElement.lang = previousLanguage; };
  }, []);

  return <main className="shop-page about-page">
    <header className="shop-intro"><div><p className="shop-eyebrow">Swiss Animatronic Works · About us</p><h1>Wir geben Figuren<em>Persönlichkeit.</em></h1></div><p className="shop-intro-copy">Figurenentwicklung, 3D-Gestaltung und Animatronik – aus Hinwil in der Schweiz.</p></header>
    <section className="about-layout" aria-label="Über Swiss Animatronic Works">
      <div className="about-copy"><h2>Charakter und Technik.</h2><p>Uns interessieren die kleinen Momente, in denen eine Figur lebendig wirkt: ein Blick, ein Zwinkern, eine Bewegung. Dafür entwickeln wir Charaktere und die Technik hinter ihrem Ausdruck.</p>
        <h2>Von der Idee zur Begegnung.</h2><p>Unsere Figurenwelten umfassen Morpho-Roboter, naturwissenschaftliche Animatronics, Büsten und 160-cm-Roboter. Im Webshop kannst du die Charaktere entdecken und Fino bereits im interaktiven Builder kennenlernen.</p>
        <address><strong>Dein Ansprechpartner</strong><span>Daniel Walser · Hinwil, Schweiz</span><a href="mailto:walbero@gmx.ch">walbero@gmx.ch</a></address>
        <div className="about-actions"><Link className="shop-contact-action" to="/shop">Figuren entdecken</Link><Link to="/contact">Mit uns Kontakt aufnehmen</Link></div>
      </div>
      <div className="about-figures about-figures--animated"><img className="about-highfive" src={isPlaying ? '/media/animationen/doktor-fokus-highfive-loop.webp' : '/media/animationen/doktor-fokus-highfive-poster.png'} alt="Professor Dr. Aron Goldhirsch und Fokus geben sich ein High Five." width="1344" height="768" decoding="async"/><button type="button" className="about-animation-toggle" onClick={() => setIsPlaying(playing => !playing)} aria-pressed={!isPlaying}>{isPlaying ? 'Animation anhalten' : 'Animation abspielen'}</button></div>
    </section>
  </main>;
}
