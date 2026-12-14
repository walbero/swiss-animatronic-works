const base = '/media/technik/';
const youtubeSearch = query => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
const robotVideo = (id, title, credit, query, href) => ({ id, title, chapter: 'robotik-videos', kind: 'link', label: 'YouTube', credit: 'Fremdreferenz - ' + credit, href: href || youtubeSearch(query), sourceLabel: href ? 'Auf YouTube ansehen' : 'YouTube-Suche' });

export const ROBOT_REFERENCE_MEDIA = [
  robotVideo('referenz-robot-gaze', 'Ein lebendiger Blick', 'Disney Research - Realistic and Interactive Robot Gaze', 'Disney Research Realistic and Interactive Robot Gaze'),
  robotVideo('referenz-robot-learning', 'Wie Roboter Bewegungen lernen', '60 Minutes - oeffentliche Robotikreferenz', '60 Minutes robot movements learning humanoid robot'),
  robotVideo('referenz-humanoid-demonstration', 'Humanoider Roboter auf der Buehne', 'oeffentliche Robotikvorfuehrung', 'humanoid robot stage demonstration'),
  robotVideo('referenz-humanoid-motion', 'Bewegung als Vorbild', 'Space and Technology - Social-Media-Video', 'Space and Technology humanoid robot movement'),
  robotVideo('referenz-face-mechanism', 'Blick in eine Gesichtsmechanik', 'Will Cogley - Patent law is so confusing!', 'Will Cogley Patent law is so confusing', 'https://www.youtube.com/watch?v=nE8npW5I9F4'),
  robotVideo('referenz-iron-mechanism', 'IRON - Blick unter die Oberflaeche', 'Xrobohub - Video ueber XPeng IRON', 'Xrobohub XPeng IRON robot'),
  robotVideo('referenz-humanoid-faces', 'Gesichter und Koerper in der Robotik', 'Smart Ai Future - Social-Media-Montage', 'Smart Ai Future robot faces humanoid'),
  robotVideo('referenz-modular-faces', 'Austauschbare Gesichter', 'Realbotix - Modular Faces', 'Realbotix Modular Faces robot'),
  robotVideo('referenz-realbotix-robots', 'Realbotix - Figuren und Bauformen', 'Realbotix - Herstellerreferenz', 'Realbotix robots humanoid'),
  robotVideo('referenz-robot-face-reveal', 'Von der Gesichtsmaske zur Mechanik', 'AIBrainBeastExplorer - Social-Media-Video', 'AIBrainBeastExplorer robot face mechanism'),
];

const research = (id, file, title, label, credit, href, license, licenseHref) => ({ id:'raptor-'+id, chapter:'velociraptor', kind:'image', src:base+'raptor-'+file, title, label, dateLabel:'Recherche · '+label, credit, href, license, licenseHref });
export const RAPTOR_RESEARCH_MEDIA = [
  research('konzept-1','konzept-1.png','Figurenidee mit Federkleid','Konzeptbild','Konzeptvisualisierung · Recherche zum Projekt Velociraptor; keine Aufnahme eines fertigen Animatronics'),
  research('proportionen','proportionen.png','Velociraptor im Grössenvergleich','Anatomie','Matt Martyniuk / Serenthia · Wikimedia Commons · PNG-Darstellung der Originalgrafik','https://commons.wikimedia.org/wiki/File:Vraptor_Scale.svg','CC BY 2.5','https://creativecommons.org/licenses/by/2.5/'),
  research('mechanik-1','mechanik-1.jpg','Anlenkung und Zylinder','Mechanikreferenz','Fremdreferenz · bereitgestellter Ausschnitt einer Mechanikaufnahme'),
  research('schadel-velociraptor','schadel-velociraptor.jpg','Velociraptor – Schädelstudie','Anatomie','Fremdreferenz · Foto: Kabacchi · bereitgestellter Bildausschnitt','https://www.dinodata.de/animals/dinosaurs/pages_v/velociraptor.php'),
  research('konzept-2','konzept-2.png','Alternative mit ausgeprägtem Federkleid','Konzeptbild','Konzeptvisualisierung · Recherche zum Projekt Velociraptor; keine Aufnahme eines fertigen Animatronics'),
  { id:'raptor-dino-film', chapter:'velociraptor', kind:'link', title:'Raptor - bewegliche Innenkonstruktion', label:'YouTube', dateLabel:'Recherche - Bewegung', credit:'Fremdreferenz - Animatronics Fans Everywhere! / Jerry Huang - Dinosaur Internal Skeleton Structure', href:youtubeSearch('Animatronics Fans Everywhere Jerry Huang Dinosaur Internal Skeleton Structure'), sourceLabel:'YouTube-Suche' },
  research('darstellungen','darstellungen.jpg','Velociraptor-Darstellungen im Wandel','Bildreferenz','Fremdreferenz · Velociraptor Through the Decades · bereitgestelltes Recherchebild'),
  research('groessenvergleich','groessenvergleich.webp','Grössenvergleich und Körperhaltung','Anatomie','Fremdreferenz · Dinodata.de · Quellenmarkierung und CC-BY-Hinweis im Bild erhalten','https://www.dinodata.de/animals/dinosaurs/pages_v/velociraptor.php'),
  research('laufstudie','laufstudie.jpg','Illustration einer Laufhaltung','Bildreferenz','Fremdreferenz · Alamy · Bild-ID 2DA3AA9 · Wasserzeichen unverändert erhalten'),
  research('skelett','skelett.jpg','Skelett als Formreferenz','Anatomie','Fremdreferenz · bereitgestellte Skelettabbildung'),
  research('steuerung','steuerung.jpg','Steuerung und Versuchsaufbau','Mechanikreferenz','Fremdreferenz · bereitgestellter Ausschnitt einer Steuerungsaufnahme'),
  research('gelenke','gelenke.jpg','Gelenke, Leitungen und Antrieb','Mechanikreferenz','Fremdreferenz · bereitgestellter Ausschnitt einer Mechanikaufnahme'),
  research('hebel','hebel.jpg','Hebel und bewegliche Verbindungen','Mechanikreferenz','Fremdreferenz · bereitgestellter Ausschnitt einer Mechanikaufnahme'),
  research('deinonychus-wien','deinonychus-wien.jpg','Deinonychus im NHM Wien – Vergleich','Anatomie','Foto: Domser · Rekonstruktion: Stephen Czerkas · Vergleichsmaterial zu einer anderen Dinosaurierart','https://commons.wikimedia.org/wiki/File:Deinonychus_im_NHM_Wien.JPG','Foto: Public Domain'),
  research('konzept-3','konzept-3.png','Figurenstudie mit geöffneten Armen','Konzeptbild','Konzeptvisualisierung · Recherche zum Projekt Velociraptor; keine Aufnahme eines fertigen Animatronics'),
  research('konzept-4','konzept-4.png','Alternative Licht- und Oberflächenstudie','Konzeptbild','Konzeptvisualisierung · Recherche zum Projekt Velociraptor; keine Aufnahme eines fertigen Animatronics'),
  research('deinonychus-schadel','deinonychus-schadel.jpg','Deinonychus – Schädelvergleich','Anatomie','Foto: OnFirstWhoIs · Field Museum / Wikimedia Commons · unverändert · Vergleichsmaterial zu einer anderen Dinosaurierart','https://commons.wikimedia.org/wiki/File:FMNH_Deinonychus_Skull.JPG','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'),
  research('fuellsystem','fuellsystem.png','Füllsystem als Fertigungsidee','Werkzeugrecherche','Fremdreferenz · Expondo / Royal Catering · historische Produktansicht zur Werkzeugrecherche; kein Angebot von Swiss Animatronic Works'),
  research('poliertrommel','poliertrommel.png','Vibrierende Poliertrommel','Werkzeugrecherche','Fremdreferenz · Galaxus / Holzmann · historische Produktansicht zur Werkzeugrecherche; kein Angebot von Swiss Animatronic Works'),
];
