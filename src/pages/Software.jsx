import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Shop.css';
import './Software.css';

const PROJECT_MEDIA = {
  builderView: { title: 'SAW Builder · Konzeptansicht', src: '/media/software/saw-builder-konzeptansicht.png', alt: 'Vorhandene Konzeptvisualisierung einer Builder-Oberfläche mit Figur, Rig und Gesichtsmarkern', caption: 'Konzeptansicht aus den SAW-Projektunterlagen · illustrative Oberfläche und Beispielwerte.' },
  builderFlow: { title: 'SAW Builder · von der Form zur Mechanik', src: '/media/software/saw-builder-zielablauf.png', alt: 'Konzeptvisualisierung der Entwicklung einer Fantasiefigur von der Skulptur über Skelett und Mechanik bis zu Bauteilen', caption: 'Konzeptvisualisierung aus den SAW-Projektunterlagen · Zielablauf, illustrative Funktionen und Beispielwerte.' },
  workshop: { title: 'Virtuelle Werkstatt · Zielbild', src: '/media/software/virtuelle-werkstatt-konzept.png', alt: 'KI-Konzeptillustration: Animatronikkopf, Stereokamera, digitales Kopfmodell und VR-Brille an einer Werkbank', caption: 'KI-Konzeptillustration · geplantes Zusammenspiel von Kamera, 3D-Modell und VR. Die reale Werkstatt ist weiter unten abgebildet.' },
  facelab: { title: 'SAW FaceLab · Secondface', src: '/media/software/saw-facelab-secondface-konzept.png', alt: 'KI-Konzeptillustration: Silikongesicht mit innerer Topografie, eine getrennte mechanische Unterschale und ein separates Formelement', caption: 'KI-Konzeptillustration · Silikonhaut, innere Topografie und separate Mechanik. Das interaktive Schema darunter erklärt den Aufbau.' },
};

const SOFTWARE_VIDEOS = [
  { id: 'vision-tracker', kind: 'video', title: 'SAW Vision Tracker', src: '/media/software/videos/saw-vision-tracker.mp4', poster: '/media/software/videos/saw-vision-tracker-poster.jpg', alt: 'Bildschirmaufnahme des SAW Vision Trackers mit Kamerabild und dreidimensionaler Kopfmechanik', typeLabel: 'Bildschirmaufnahme · 1:27', caption: 'Gesichtserfassung im Kamerabild und die 3D-Referenz einer Kopfmechanik. Gezeigt wird der Modus mit virtuellen Servos.' },
  { id: 'animatronic-builder', kind: 'video', title: 'Swiss Animatronic Builder', src: '/media/software/videos/swiss-animatronic-builder.mp4', poster: '/media/software/videos/swiss-animatronic-builder-poster.jpg', alt: 'Bildschirmaufnahme des Swiss Animatronic Builders mit einer dreidimensionalen Drachenfigur und Konstruktionswerkzeugen', typeLabel: 'Bildschirmaufnahme · 5:46', caption: 'Ein Rundgang durch den vorhandenen Entwicklungsstand: Konstruktion, Werkstatt-Assistent und Animationstest.' },
  { id: 'sawservo', kind: 'video', title: 'Puppe SAWServo', src: '/media/software/videos/puppe-sawservo.mp4', poster: '/media/software/videos/puppe-sawservo-poster.jpg', alt: 'Reale animatronische Puppe auf einem Arbeitstisch vor dem digitalen Figurenmodell auf dem Bildschirm', typeLabel: 'Praxistest · 1:27', caption: 'Figurenbewegungen am realen Aufbau. Im Hintergrund ist das digitale Modell auf dem Bildschirm zu sehen.' },
];

function SoftwareMedia({ item, onOpen, priority = false }) {
  const isVideo = item.kind === 'video';
  return <figure className={'software-media' + (isVideo ? ' software-media--video' : '')}><button type="button" onClick={() => onOpen(item)} aria-label={item.title + (isVideo ? ' abspielen' : ' vergrössern')}><img src={isVideo ? item.poster : item.src} alt={item.alt} width="1536" height="1024" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'}/>{isVideo && <svg className="software-play-icon" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><path d="m26 20 19 12-19 12Z"/></svg>}<span>{isVideo ? 'Film abspielen' : 'Bild vergrössern'}</span></button><figcaption>{item.caption}</figcaption></figure>;
}

function SoftwareRecordings({ onOpen }) {
  return <section className="software-recordings" id="softwarefilme" aria-labelledby="software-recordings-title"><p className="software-eyebrow">Originalfilme aus meiner Entwicklungsarbeit</p><h2 id="software-recordings-title">Die Software in Aktion.</h2><p className="software-recordings-intro">Von der Bildschirmoberfläche bis zur bewegten Puppe: drei Einblicke in den tatsächlichen Entwicklungsstand.</p><div className="software-recordings-grid">{SOFTWARE_VIDEOS.map(item => <article key={item.id}><p className="software-recording-type">{item.typeLabel}</p><h3>{item.title}</h3><SoftwareMedia item={item} onOpen={onOpen}/></article>)}</div></section>;
}

function Workflow({ title, steps }) {
  return <figure className="software-workflow"><figcaption>{title}</figcaption><ol>{steps.map(step => <li key={step[0]}><span className="software-flow-joint" aria-hidden="true"/><strong>{step[0]}</strong><span>{step[1]}</span></li>)}</ol></figure>;
}

function SystemDiagram() {
  return <section className="software-system" aria-labelledby="software-system-title"><p className="software-eyebrow">Das gemeinsame Ziel</p><h2 id="software-system-title">Vom digitalen Entwurf zur realen Figur.</h2><p className="software-system-note">Geplantes Zusammenspiel · Schnittstellen werden schrittweise entwickelt.</p><div className="software-system-nodes"><div><ProjectIcon kind="builder"/><h3>SAW Builder</h3><p>Figur, Baugruppen und Konstruktion planen</p></div><div><ProjectIcon kind="face"/><h3>SAW FaceLab</h3><p>Haut, innere Topografie und Mimik entwickeln</p></div><div><ProjectIcon kind="workshop"/><h3>Virtuelle Werkstatt</h3><p>Reale Werkstatt und digitale Modelle verbinden</p></div></div><svg className="software-system-lines" viewBox="0 0 1000 68" preserveAspectRatio="none" aria-hidden="true"><path d="M166 0v22q0 10 10 10h314q10 0 10 10v26 M500 0v68 M834 0v22q0 10-10 10H510q-10 0-10 10v26" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/></svg><div className="software-system-result"><strong>Der reale Prototyp</strong><span>Beobachten · messen · verbessern</span></div><p className="software-system-feedback">Erkenntnisse aus der Werkstatt fliessen in die nächste digitale Überarbeitung ein.</p></section>;
}

function ProjectIcon({ kind }) {
  return <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === 'builder' ? <><path d="m20 3 15 9v17l-15 9L5 29V12Z M5 12l15 9 15-9 M20 21v17 M12 8l15 9v8"/><path d="m13 17 7-4 7 4"/></> : kind === 'workshop' ? <><rect x="3" y="5" width="34" height="24" rx="3"/><path d="M13 36h14 M20 29v7 M9 23V12h22v11 M9 17h22 M15 17v6 M26 17v6"/></> : <><path d="M12 33C6 25 5 13 11 7c4-5 14-5 18 0 6 6 5 18-1 26 M12 33c4 5 12 5 16 0 M11 16h5 M24 16h5 M20 16l-2 8h5 M15 28c3 3 7 3 10 0"/><path d="M7 10 3 8 M33 10l4-2 M5 25l-3 2 M35 25l3 2"/></>}
  </svg>;
}

function WorkshopDiagram() {
  return <figure className="software-figure software-workshop-figure">
    <div className="software-workshop-photo"><img src="/media/technik/img_8234-werkstatt-2026.jpg" alt="Einblick in die reale SAW-Werkstatt in Hinwil" loading="lazy" width="960" height="720"/><span>Werkstattaufnahme · kein Livebild</span></div>
    <div className="software-workshop-link" aria-hidden="true"><span/><ProjectIcon kind="workshop"/><span/></div>
    <div className="software-workshop-target"><p>Geplante Verbindung</p><strong>Reale Werkstatt.<br/>Digitaler Arbeitsraum.</strong><span>Kameraansicht · 3D-Modelle · VR</span></div>
    <figcaption>Zielarchitektur der Virtuellen Werkstatt · Kameraaufnahme und digitale Umgebung sollen zusammenfinden.</figcaption>
  </figure>;
}

function FaceLabDiagram() {
  const [mode, setMode] = useState('casting');
  const isCasting = mode === 'casting';
  return <figure className="software-figure software-face-figure">
    <div className="software-diagram-switch" role="group" aria-label="Secondface-Aufbau vergleichen">
      <button type="button" aria-pressed={isCasting} onClick={() => setMode('casting')}>Beim Giessen</button>
      <button type="button" aria-pressed={!isCasting} onClick={() => setMode('assembly')}>Im Zusammenbau</button>
    </div>
    <svg viewBox="0 0 560 340" role="img" aria-labelledby="facelab-diagram-title facelab-diagram-description">
      <title id="facelab-diagram-title">{isCasting ? 'Secondface wird durch den inneren Gussformkern in die Rückseite der Silikonhaut übertragen' : 'Die Silikonhaut mit Secondface liegt über einer getrennten mechanischen Unterschale'}</title>
      <desc id="facelab-diagram-description">Schematischer Querschnitt. Secondface ist eine Topografie an der Innenseite der Silikonhaut. Die mechanische Unterschale ist ein eigenständiges Bauteil.</desc>
      <g fontFamily="Arial, sans-serif"><text x="32" y="34" fill="#f8f5ec" fontSize="18">Sichtbare Gesichtsoberfläche</text><path d="M220 43v35" fill="none" stroke="#d5dcd5"/>
        <path d="M32 108C91 66 137 72 190 92S284 119 340 82s125-9 188 16L528 147C465 122 409 107 351 137S247 162 195 136c-17-8-22 9-36 1s-17-22-34-14-21 21-35 14-33 6-58 15Z" fill="#d3b576" fillOpacity=".55" stroke="#f3d58e" strokeWidth="2"/>
        <text x="32" y="199" fill="#f3d58e" fontSize="18">Secondface</text><text x="32" y="222" fill="#c7cec7" fontSize="16">Innenseite der Silikonhaut</text><path d="m176 186 19-50" fill="none" stroke="#f3d58e" strokeDasharray="4 4"/>
        {isCasting ? <><path d="M32 166c25-20 44-22 58-15s18-7 35-14 20 7 34 14 19-9 36-1c52 26 98 31 156 1s114-15 177 10v126H32Z" fill="#527468" fillOpacity=".35" stroke="#9db8ac" strokeWidth="1.5"/><text x="300" y="255" fill="#e4eee7" fontSize="18">Innerer Gussformkern</text><text x="300" y="278" fill="#b7cbbf" fontSize="16">überträgt die Topografie</text></> : <><path d="M32 253c90-41 135-12 204-6s120-24 164-21 79 6 128 29v20c-49-23-84-26-128-29s-95 27-164 21S122 232 32 273Z" fill="#719387" fillOpacity=".32" stroke="#bed3c7" strokeWidth="1.5"/><path d="M116 138v98 M452 125v104" stroke="#d3b576" strokeWidth="5" strokeDasharray="3 4"/><path d="M350 290v-77 M339 236l11-23 11 23" stroke="#f3d58e" strokeWidth="2" fill="none"/><text x="32" y="313" fill="#e4eee7" fontSize="18">Separate mechanische Unterschale</text></>}
      </g>
    </svg>
    <p className="software-mobile-key">Silikonhaut mit Secondface · {isCasting ? 'innerer Gussformkern' : 'separate mechanische Unterschale'}</p>
    <figcaption aria-live="polite">{isCasting ? 'Konzeptskizze · Der Formkern prägt die innere Topografie der Silikonhaut.' : 'Konzeptskizze · Die Unterschale bleibt getrennt. Verleimung und Aktuatoren sollen die Hautbewegung gezielt führen.'}</figcaption>
  </figure>;
}

function DevelopmentNotes({ current, next, questions }) {
  return <details className="software-development-details"><summary>Entwicklungsstand und nächste Schritte</summary><div className="software-development-notes">
    <div><h3>Aktueller Stand</h3><p>{current}</p></div>
    <div><h3>Nächster Schritt</h3><p>{next}</p></div>
    <div className="software-open-questions"><h3>Was noch geprüft werden muss</h3><p>{questions}</p></div>
  </div></details>;
}

export default function Software() {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const dialogRef = useRef(null);
  useEffect(() => { const dialog = dialogRef.current; if (selectedMedia && !dialog.open) dialog.showModal(); else if (!selectedMedia && dialog.open) dialog.close(); }, [selectedMedia]);
  useEffect(() => {
    const previousTitle = document.title, previousLanguage = document.documentElement.lang;
    document.title = 'Software & Entwicklung · Swiss Animatronic Works';
    document.documentElement.lang = 'de-CH';
    const anchor = document.getElementById(window.location.hash.slice(1));
    if (anchor) anchor.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
    return () => { document.title = previousTitle; document.documentElement.lang = previousLanguage; };
  }, []);

  return <main className="software-page">
    <header className="software-hero">
      <p className="software-eyebrow">Software &amp; Entwicklung · Swiss Animatronic Works</p>
      <div className="software-hero-layout"><div><h1>Eigene Werkzeuge.<span>Für lebendige Figuren.</span></h1><p>Hinter meinen Figuren stehen auch eigene Softwareprojekte – nach meinen Ideen und Anforderungen, mit KI-Unterstützung entwickelt.</p><a className="software-films-link" href="#softwarefilme">Die Softwarefilme ansehen</a><Link to="/motivation">Mein persönlicher Antrieb</Link></div><SoftwareMedia item={PROJECT_MEDIA.builderView} onOpen={setSelectedMedia} priority/></div>
    </header>

    <nav className="software-project-nav" aria-label="Softwareprojekte">
      <a href="#saw-builder"><ProjectIcon kind="builder"/><span>SAW Builder<small>Konstruieren und planen</small></span></a>
      <a href="#virtuelle-werkstatt"><ProjectIcon kind="workshop"/><span>Virtuelle Werkstatt<small>Räume und Modelle verbinden</small></span></a>
      <a href="#saw-facelab"><ProjectIcon kind="face"/><span>SAW FaceLab<small>Mimik von innen gestalten</small></span></a>
    </nav>

    <SoftwareRecordings onOpen={setSelectedMedia}/>

    <SystemDiagram/>

    <article className="software-project" id="saw-builder" aria-labelledby="saw-builder-title">
      <div className="software-project-heading"><p className="software-status software-status--existing">Prototyp vorhanden · in Entwicklung</p><p className="software-project-category">Konstruktion &amp; Planung</p></div>
      <div className="software-project-copy software-project-intro"><h2 id="saw-builder-title">SAW Builder</h2><p className="software-alias">AnimatronicBuilder</p><p className="software-lead">Die Figur als zusammenhängendes Projekt begreifen.</p><p>Eigene Modelle aus Blender, Baugruppen, Bauteile, Kosten und Montageaufgaben kommen in einer Windows-Anwendung zusammen. Ein lokaler Prototyp ist vorhanden und wird an eigenen Figuren weiterentwickelt.</p></div>
      <SoftwareMedia item={PROJECT_MEDIA.builderFlow} onOpen={setSelectedMedia}/>
      <Workflow title="Entwicklungsablauf · vom Modell zum realen Prüfstück" steps={[["3D-Modell", "Eigene Form aus Blender übernehmen"], ["Baugruppen", "Bauteile und Aktuatoren zusammenstellen"], ["Konstruktion", "Abmessungen, Teile und Kosten prüfen"], ["Realer Aufbau", "Fertigen, montieren und erproben"]]}/>
      <DevelopmentNotes current="Ein lokaler Programmstand mit Blender-Austausch, Bauteil- und Konstruktionswerkzeugen liegt vor. Die Funktionen werden an eigenen Figuren weiterentwickelt." next="Den Ablauf an einer realen Referenzfigur weiter erproben und digitale Planung mit den tatsächlich gefertigten Bauteilen abgleichen." questions="Masshaltigkeit, Kompatibilität, Kollisionen und Montage müssen am jeweiligen Modell geprüft werden. Eine digitale Vorschau allein bestätigt noch keine funktionierende Mechanik oder sichere Hardwaresteuerung."/>
    </article>

    <article className="software-project" id="virtuelle-werkstatt" aria-labelledby="virtual-workshop-title">
      <div className="software-project-heading"><p className="software-status">Konzept · erste Teilfunktionen angelegt</p><p className="software-project-category">Telepräsenz &amp; digitaler Arbeitsraum</p></div>
      <div className="software-project-title"><h2 id="virtual-workshop-title">Virtuelle Werkstatt</h2><p>SAW Remote Workshop</p></div>
      <SoftwareMedia item={PROJECT_MEDIA.workshop} onOpen={setSelectedMedia}/>
      <div className="software-project-layout software-project-layout--reverse"><div className="software-project-copy"><p className="software-lead">Die Werkstatt auch aus der Ferne erleben.</p><p>Die reale Werkstatt in Hinwil und die digitale Konstruktion sollen zu einem gemeinsamen Arbeitsraum werden. Kameraansichten und 3D-Modelle könnten nebeneinander oder später in einer VR-Ansicht erfahrbar sein.</p><p>Ein Werkstattbereich mit Kameraeinbindung ist angelegt. Die zusammengeführte Stereo- und VR-Umgebung ist ein Entwicklungsziel.</p></div><WorkshopDiagram/></div>
      <Workflow title="Geplantes Zusammenspiel · Kamera und digitaler Raum" steps={[["Werkstatt", "Kamera erfasst den realen Arbeitsbereich"], ["Übertragung", "Bild und räumliche Zuordnung prüfen"], ["Digitaler Raum", "3D-Modelle mit der Ansicht verbinden"], ["Erprobung", "Darstellung und Verzögerung testen"]]}/>
      <DevelopmentNotes current="Ein Werkstattbereich mit Kameraeinbindung ist im vorhandenen SAW-Programmstand angelegt. Die zusammengeführte Stereo- und VR-Umgebung ist ein Entwicklungsziel." next="Kameraübertragung und räumliche Darstellung zunächst in einem begrenzten Versuchsaufbau testen." questions="Bildverzögerung, Synchronisation, räumliche Zuordnung und angenehme VR-Darstellung müssen praktisch geprüft werden. Eine spätere Fernsteuerung realer Geräte braucht eine gesonderte Erprobung und ein geeignetes Sicherheitskonzept."/>
    </article>

    <article className="software-project" id="saw-facelab" aria-labelledby="saw-facelab-title">
      <div className="software-project-heading"><p className="software-status">Konzept · erste Umsetzung vorgesehen</p><p className="software-project-category">Gesichtshaut &amp; Mimik</p></div>
      <div className="software-project-title"><h2 id="saw-facelab-title">SAW FaceLab</h2><p>Mit dem Secondface-Konzept von Daniel Walser</p></div>
      <SoftwareMedia item={PROJECT_MEDIA.facelab} onOpen={setSelectedMedia}/>
      <div className="software-project-layout"><div className="software-project-copy"><p className="software-lead">Ein Gesicht von innen verstehen.</p><p>Ein geplantes Werkzeug auf Blender-Basis für individuelle Gesichter, Silikonhaut, Gussformen und mechanische Unterschalen.</p><p><strong>Secondface</strong> ist die gezielt gestaltete Topografie an der Innenseite der Silikonhaut. Ein innerer Gussformkern soll sie beim Giessen übertragen. Material, Verleimung und Aktuatorbewegung sollen gemeinsam die Faltenbildung beeinflussen.</p><p>Die mechanische Unterschale bleibt ein separates Bauteil. Vergleiche die beiden Aufbauten im Schema.</p></div><FaceLabDiagram/></div>
      <Workflow title="Geplanter FaceLab-Ablauf · schrittweise in Blender entwickeln" steps={[["Gesicht", "Individuelles 3D-Gesicht importieren"], ["Silikonhaut", "Dicke und Secondface gestalten"], ["Formen", "Gussformkern und Unterschale ableiten"], ["Mimik", "Bewegungen an realen Proben prüfen"]]}/>
      <DevelopmentNotes current="Der Ablauf für SAW FaceLab 0.1 ist konzipiert. Vorgesehen sind zunächst Gesichtsimport, einstellbare Hautdicke, Secondface-Geometrie sowie getrennte Gussformkerne und Unterschalen." next="Einen ersten Geometrie-Prototyp in Blender umsetzen und an einem Referenzgesicht prüfen. Simulation und Aktuatorintegration folgen schrittweise." questions="Ob die gewünschte Faltenbildung und Mimik entstehen, muss an realen Silikonproben und Bewegungsversuchen geprüft werden. Für eine belastbare Materialsimulation reichen Angaben zur Shore-Härte allein nicht aus."/>
    </article>

    <aside className="software-purpose" aria-labelledby="software-purpose-title"><p className="software-eyebrow">Von der Idee zur Erprobung</p><h2 id="software-purpose-title">Software, die aus der Werkstatt entsteht.</h2><p>Die Programme sind Werkzeuge meiner eigenen Entwicklungsarbeit. Neue Funktionen sollen sich an konkreten Figuren und realen Versuchen bewähren. Vorhandene Prototypen und geplante Erweiterungen sind deshalb jeweils gekennzeichnet.</p><div><Link to="/technology">Einblicke in die Technik</Link><Link to="/contact">Über die Entwicklung sprechen</Link></div></aside>
    <dialog ref={dialogRef} className="software-media-dialog" aria-labelledby="software-media-title" onCancel={() => setSelectedMedia(null)} onClose={() => setSelectedMedia(null)} onClick={event => { if (event.target === event.currentTarget) setSelectedMedia(null); }}>
      {selectedMedia && <section><header><h2 id="software-media-title">{selectedMedia.title}</h2><button type="button" aria-label={selectedMedia.kind === 'video' ? 'Video schliessen' : 'Bildansicht schliessen'} onClick={() => setSelectedMedia(null)}>×</button></header>{selectedMedia.kind === 'video' ? <video key={selectedMedia.src} src={selectedMedia.src} poster={selectedMedia.poster} controls autoPlay playsInline preload="metadata" aria-label={selectedMedia.title}>Dein Browser unterstützt dieses Video nicht. <a href={selectedMedia.src}>Film öffnen</a></video> : <img src={selectedMedia.src} alt={selectedMedia.alt}/>}<p>{selectedMedia.caption}</p></section>}
    </dialog>
  </main>;
}
