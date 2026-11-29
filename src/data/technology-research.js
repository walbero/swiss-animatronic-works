const base = '/media/technik/';
const robotVideo = (id, title, credit, href) => ({ id, title, chapter:'robotik-videos', kind:'video', src:base+id+'.mp4', poster:base+id+'-poster.jpg', dateLabel:'Fremdreferenz · Robotik', label:'Referenzvideo', credit:'Fremdreferenz · '+credit, href });

export const ROBOT_REFERENCE_MEDIA = [
  robotVideo('referenz-robot-gaze','Ein lebendiger Blick','Disney Research · Realistic and Interactive Robot Gaze','https://la.disneyresearch.com/publication/realistic-and-interactive-robot-gaze/'),
  robotVideo('referenz-robot-learning','Wie Roboter Bewegungen lernen','60 Minutes · Bildschirmaufnahme eines Facebook-Videos'),
  robotVideo('referenz-humanoid-demonstration','Humanoider Roboter auf der Bühne','Facebook · Aufnahme einer öffentlichen Robotikvorführung'),
  robotVideo('referenz-humanoid-motion','Bewegung als Vorbild','Space and Technology · Social-Media-Video'),
  robotVideo('referenz-face-mechanism','Blick in eine Gesichtsmechanik','Will Cogley · Patent law is so confusing!','https://www.youtube.com/watch?v=nE8npW5I9F4'),
  robotVideo('referenz-iron-mechanism','IRON – Blick unter die Oberfläche','Xrobohub · Video über XPeng IRON'),
  robotVideo('referenz-humanoid-faces','Gesichter und Körper in der Robotik','Smart Ai Future · Social-Media-Montage'),
  robotVideo('referenz-modular-faces','Austauschbare Gesichter','Realbotix · Modular Faces','https://www.realbotix.com/gallery'),
  robotVideo('referenz-realbotix-robots','Realbotix – Figuren und Bauformen','Realbotix · Bildschirmaufnahme der Herstellerseite','https://www.realbotix.com/gallery'),
  robotVideo('referenz-robot-face-reveal','Von der Gesichtsmaske zur Mechanik','AIBrainBeastExplorer · Social-Media-Video'),
];

const research = (id, file, title, label, credit, href, license, licenseHref) => ({ id:'raptor-'+id, chapter:'velociraptor', kind:'image', src:base+'raptor-'+file, title, label, dateLabel:'Recherche · '+label, credit, href, license, licenseHref });
export const RAPTOR_RESEARCH_MEDIA = [
  research('konzept-1','konzept-1.png','Figurenidee mit Federkleid','Konzeptbild','Konzeptvisualisierung · Recherche zum Projekt Velociraptor; keine Aufnahme eines fertigen Animatronics'),
  research('proportionen','proportionen.png','Velociraptor im Grössenvergleich','Anatomie','Matt Martyniuk / Serenthia · Wikimedia Commons · PNG-Darstellung der Originalgrafik','https://commons.wikimedia.org/wiki/File:Vraptor_Scale.svg','CC BY 2.5','https://creativecommons.org/licenses/by/2.5/'),
  research('mechanik-1','mechanik-1.jpg','Anlenkung und Zylinder','Mechanikreferenz','Fremdreferenz · bereitgestellter Ausschnitt einer Mechanikaufnahme'),
  research('schadel-velociraptor','schadel-velociraptor.jpg','Velociraptor – Schädelstudie','Anatomie','Fremdreferenz · Foto: Kabacchi · bereitgestellter Bildausschnitt','https://www.dinodata.de/animals/dinosaurs/pages_v/velociraptor.php'),
  research('konzept-2','konzept-2.png','Alternative mit ausgeprägtem Federkleid','Konzeptbild','Konzeptvisualisierung · Recherche zum Projekt Velociraptor; keine Aufnahme eines fertigen Animatronics'),
  { id:'raptor-dino-film', chapter:'velociraptor', kind:'video', src:base+'raptor-dino.mp4', poster:base+'raptor-dino-poster.jpg', title:'Raptor – bewegliche Innenkonstruktion', label:'Referenzvideo', dateLabel:'Recherche · Bewegung', credit:'Fremdreferenz · Animatronics Fans Everywhere! / Jerry Huang · Dinosaur Internal Skeleton Structure' },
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
