import robot160 from '../assets/shop/roboterpuppe-160-cm-freigestellt.png';
import { ROBOT_REFERENCE_MEDIA, RAPTOR_RESEARCH_MEDIA } from './technology-research';
const base = '/media/technik/';
const video = (id, title, date, dateLabel) => ({ id, title, date, dateLabel, chapter: '2020', kind: 'video', src: `${base}${id}.mp4`, poster: `${base}${id}-poster.jpg`, credit: 'Eigene Werkstattaufnahme · früher Prototyp' });
const photo = (id, title) => ({ id, title, date: `${id.slice(0,4)}-${id.slice(4,6)}-${id.slice(6,8)}`, chapter: '2022', kind: 'image', src: `${base}${id}.jpg`, credit: 'Eigene Werkstattaufnahme · Entwicklungsstand 2022' });
export const FEATURED_TECHNOLOGY_FILM = {
  id: 'film-gustav-hoegen', chapter: 'referenzen', kind: 'youtube',
  title: 'The Robotics And Animatronics Behind Star Wars & Alien',
  date: '2021-02-19', dateLabel: 'Filmtipp · Gustav Hoegen', label: 'Interview · Englisch',
  youtubeId: 'HbpDhZQ7wD4', startSeconds: 1645,
  poster: `${base}gustav-hoegen-wevolver.jpg`,
  href: 'https://www.youtube.com/watch?v=HbpDhZQ7wD4&t=1645s',
  credit: 'Fremdreferenz · Wevolver / Syntiant · Voice Of Innovation · 19. Februar 2021',
  description: 'Gustav Hoegen erzählt, wie er Animatroniker wurde, wie Filmwesen für Star Wars und Alien zum Leben erwachen und welche Zukunft er für die Animatronics sieht.',
};
export const TECHNOLOGY_MEDIA = [
  FEATURED_TECHNOLOGY_FILM,
  ...[
    ['chris-clarke-film-1', 'Chris Clarke · Film 1', '0:53'],
    ['chris-clarke-film-2', 'Chris Clarke · Film 2', '0:36'],
    ['chris-clarke-film-3', 'Chris Clarke · Film 3', '0:28'],
    ['chris-clarke-film-4', 'Chris Clarke · Film 4', '0:26'],
  ].map(([id,title,duration]) => ({ id, title, chapter:'impressionen', kind:'video', src:`${base}${id}.mp4`, poster:`${base}${id}-poster.jpg`, label:'Fremdaufnahme', dateLabel:`Chris Clarke · ${duration} Min.`, credit:'Fremdaufnahme · Chris Clarke. Keine eigene Arbeit von Daniel Walser oder Swiss Animatronic Works. Rechte bei den jeweiligen Urhebern und Rechteinhabern.' })),
  { id:'gary-willett-formenbau', title:'Gary Willett · Formenbau', chapter:'impressionen', kind:'video', src:`${base}gary-willett-formenbau.mp4`, poster:`${base}gary-willett-formenbau-poster.jpg`, label:'Fremdaufnahme', dateLabel:'Gary Willett · 0:56 Min.', credit:'Fremdaufnahme · Quelle: Gary Willett. Keine eigenen Arbeiten oder Produkte von Daniel Walser beziehungsweise Swiss Animatronic Works. Rechte verbleiben bei den jeweiligen Urhebern und Rechteinhabern.' },
  { id:'amodino-dinosaurier', title:'Amodino China · Dinosaurier', chapter:'impressionen', kind:'video', src:`${base}amodino-dinosaurier.mp4`, poster:`${base}amodino-dinosaurier-poster.jpg`, label:'Fremdaufnahme', dateLabel:'Amodino China · 0:38 Min.', credit:'Fremdaufnahme · Quelle: Amodino China, wie im Originalfilm gekennzeichnet. Keine eigenen Arbeiten oder Produkte von Swiss Animatronic Works. Rechte verbleiben bei den jeweiligen Urhebern und Rechteinhabern.' },
  { id:'fufu-film', title:'Fufu · Galaxus', chapter:'impressionen', kind:'video', src:`${base}fufu-film.mp4`, poster:`${base}fufu-film-poster.jpg`, label:'Fremder Werbefilm', dateLabel:'Galaxus · 3:13 Min.', statement:'«Dieser Film zeigt genau das, was ich mit meinen Puppen erreichen möchte.» — Daniel Walser', credit:'Werbefilm von Galaxus · Fremdreferenz. Keine Arbeit von Swiss Animatronic Works. Rechte verbleiben bei Galaxus und den jeweiligen Urhebern und Rechteinhabern.', href:'https://www.galaxus.ch/de/page/fertig-fufu-darum-ist-das-galaxus-stofftier-ausverkauft-44613', sourceLabel:'Galaxus über Fufu' },
  video('VID_20200407_133547', 'Die ersten Versuche am offenen Kopf', '2020-04-07', '7. April 2020'),
  video('VID_20200407_133618', 'Früher Mechaniktest – zweite Aufnahme', '2020-04-07', '7. April 2020'),
  video('VID_20200407_133634', 'Früher Mechaniktest – Detail', '2020-04-07', '7. April 2020'),
  video('VID_20200410_110036', 'Der Kopf auf dem Prüfstand', '2020-04', 'April 2020'),
  video('VID_20200410_110055', 'Weitere Versuche mit dem Kopfprototyp', '2020-04', 'April 2020'),
  photo('20220131_183712', 'Figur auf dem Prüfstand'),
  photo('20220131_183731', 'Aufbau von Kopf, Rumpf und Armen'),
  photo('20220201_161539', 'Mechanik und Figur am Werkstatttisch'),
  photo('20220218_143517', 'Einblick in die Kopfmechanik'),
  photo('20220222_152157', 'Servos und Halterungen im Kopf'),
  { ...video('20220222_152218', 'Kopfmechanik im Werkstattversuch', '2022-02-22', '22. Februar 2022'), chapter: '2022', credit: 'Eigene Werkstattaufnahme · Entwicklungsstand 2022' },
  photo('20220224_153646', 'Kopfmechanik mit Anlenkung'),
  photo('20220224_155317', 'Charakterköpfe und Körperteile'),
  photo('20220224_160127', 'Schalen und Gelenkteile'),
  photo('20220306_134539', 'Vorbereitung für den Formenbau'),
  photo('20220308_120147', 'Abformungen auf der Werkbank'),
  photo('20220313_104400', 'Formenbau für einzelne Körperteile'),
  photo('20220324_160159', 'Gesichtsform im Detail'),
  photo('20220329_154601', 'Fernsteuerungen am Versuchsplatz'),
  photo('20220331_154825', 'Schalen, Bauteile und Versuchsaufbau'),
  photo('20220331_154835', 'Gesicht und Rumpfschale'),
  photo('20220331_154842', 'Formen und Werkzeuge'),
  photo('20220407_153613', 'Servos in der gedruckten Struktur'),
  photo('20220408_170059', 'Kopfstruktur und Servomechanik'),
  photo('20220409_190151', 'Arduino und Servo am Testplatz'),
  photo('20220722_153843', 'Arbeit am Charakterkopf'),
  ...[
    ['img_8232', 'Werkzeugwand und Montageplatz'],
    ['img_8234', 'Arbeitsinsel und Werkstattübersicht'],
    ['img_8235', 'Materiallager und Arbeitsbereiche'],
    ['img_8236', 'Ein Blick durch die Werkstatt'],
  ].map(([id, title]) => ({ id: `${id}-werkstatt-2026`, title, date: '2026-11-22', chapter: '2026', kind: 'image', src: `${base}${id}-werkstatt-2026.jpg`, credit: 'Eigene Werkstattaufnahme · 22. November 2026' })),
];
const concepts = [
  ['konzept-proportionen.png', 'Proportionen und Bauraum'], ['konzept-antrieb.png', 'Studie zur Antriebsversorgung'],
  ['konzept-elektronik.png', 'Visualisierung der Elektronik'], ['konzept-akku-1.png', 'Studie zur Akkuanordnung'],
  ['konzept-akku-2.png', 'Alternative Akkuanordnung'], ['konzept-akku-3.png', 'Bauraum für mehrere Akkupacks'],
];
for (const [file, title] of concepts) TECHNOLOGY_MEDIA.push({ id: file.slice(0,-4), title, chapter: 'konzepte', kind: 'image', src: base+file, credit: 'Konzeptillustration · keine Aufnahme eines fertigen Produkts' });
const disney='https://thewaltdisneycompany.org/news/olaf-robotic-character/index.html';
const references = [
  ['referenz-disney-1.png', 'Disney Imagineering – Entwicklung', 'Disney · We Call It Imagineering', disney],
  ['referenz-disney-2.png', 'Disney Imagineering – Robotermechanik', 'Disney · We Call It Imagineering', disney],
  ['referenz-disney-3.png', 'Disney Imagineering – Bewegungsstudie', 'Disney · We Call It Imagineering', disney],
  ['referenz-asimo-front.png', 'ASIMO – Ansicht von vorne', 'Honda · ASIMO'],
  ['referenz-asimo-seite.png', 'ASIMO – Seitenansicht', 'Honda · ASIMO'],
  ['referenz-kopf-1.jpg', 'Animatronischer Kopf – Vorderansicht', 'Externes Studienmaterial · Herkunftsmarkierung im Bild'],
  ['referenz-kopf-2.jpg', 'Animatronischer Kopf – Rückansicht', 'Externes Studienmaterial · Herkunftsmarkierung im Bild'],
  ['referenz-kopf-3.jpg', 'Animatronischer Kopf – Detailansicht', 'Externes Studienmaterial · Herkunftsmarkierung im Bild'],
  ['referenz-koepfe.jpg', 'Studie zu unterschiedlichen Kopfmechaniken', 'Externes Studienmaterial · Herkunftsmarkierung im Bild'],
  ['referenz-gesicht.png', 'Anatomische Studie zur Gesichtsmuskulatur', 'Externes Studienmaterial'],
  ['referenz-automaten.jpg', 'Historische Automaten als Inspiration', 'Externes Studienmaterial'],
  ['referenz-robotik.webp', 'Studienmaterial zur Robotik', 'Externes Studienmaterial'],
  ['referenz-bauteil-1.avif', 'Akku und Ladeadapter – Studie 1', 'Externes Bauteilfoto'],
  ['referenz-bauteil-2.avif', 'Akku und Ladeadapter – Studie 2', 'Externes Bauteilfoto'],
  ['referenz-bauteil-3.avif', 'Miniaturgelenk als Bauteilreferenz', 'Externes Bauteilfoto'],
];
for (const [file,title,credit,href] of references) TECHNOLOGY_MEDIA.push({ id: file.split('.')[0], title, chapter: 'referenzen', kind: 'image', src: base+file, credit: `Fremdreferenz · ${credit}`, href });
TECHNOLOGY_MEDIA.push(
  { id:'film-kiwi', chapter:'referenzen', kind:'link', title:'Project Kiwi / Groot', credit:'Fremdreferenz · Disney Imagineering / TechCrunch', href:'https://www.youtube.com/watch?v=6spi7nBqrro', description:'Disney Imagineering’s Project Kiwi is free walking robot that will make you believe in Groot' },
  { id:'film-grogu', chapter:'referenzen', kind:'link', title:'Adam Savage bringt Grogu zum Leben', credit:'Fremdreferenz · Adam Savage’s Tested', href:'https://www.youtube.com/watch?v=pX74MJjqB4k', description:'Adam Savage Brings Grogu to Life!' },
);
export const TECHNOLOGY_CHAPTERS = [
  { id:'einblicke', label:'Einblicke', title:'Von der Idee zur Bewegung.', description:'Eigene Entwicklung: erste Versuche im April 2020, Formenbau und Kopfmechanik aus 2022 sowie Einblicke in die Werkstatt im November 2026.' },
  { id:'impressionen', label:'Impressionen', title:'Impressionen', description:'Impressionen aus Fremdprojekten. Die gezeigten Figuren sind keine eigenen Produkte von Swiss Animatronic Works.', footer:'Fremdaufnahmen · Chris Clarke, Gary Willett, Amodino China und Galaxus. Keine eigenen Arbeiten oder Produkte von Swiss Animatronic Works.' },
  { id:'2020', label:'2020 · Anfänge', title:'Am Anfang stand der Versuch.', description:'Die frühen Werkstattvideos beginnen am 7. April 2020. Sie zeigen die ersten Kopfprototypen und Versuche mit ihrer Mechanik.' },
  { id:'2022', label:'2022 · Werkstatt', title:'Formen. Bauen. Ausprobieren.', description:'Werkstattaufnahmen von Januar bis Juli 2022: Kopfmechanik, Schalen, Formenbau, Servos und Versuchsaufbauten.' },
  { id:'2026', label:'2026 · Werkstatt', title:'Ein Blick in unsere Werkstatt.', description:'Arbeitsplätze, Werkzeugwand und Materiallager: vier Werkstattaufnahmen vom 22. November 2026.', footer:'Eigene Werkstattaufnahmen · 22. November 2026.' },
  { id:'robotik-videos', label:'Robotik · Videos', title:'Blick, Gesicht und Bewegung.', description:'Externe Robotikvideos aus unserer Recherchesammlung. Die gezeigten Projekte und Aufnahmen stammen von den jeweils genannten Urhebern.', footer:'Fremdreferenzen aus der Robotik · keine Vorführungen unserer Produkte.' },
  { id:'velociraptor', label:'Velociraptor · Recherche', title:'Vom Fossil zur Figurenidee.', description:'Anatomie, Grössenvergleiche, Mechanik, Konzeptbilder und Werkzeugrecherche. Deinonychus dient ausdrücklich als Vergleichsmaterial.', footer:'Recherchematerial · Konzeptbilder und externe Referenzen sind gekennzeichnet.' },
  { id:'konzepte', label:'Konzeptstudien', title:'Ideen für die nächsten Schritte.', description:'Visualisierungen zu Proportionen, Bauraum, Elektronik und Energieversorgung. Entwürfe, keine fertigen Produkte.' },
  { id:'referenzen', label:'Inspiration', title:'Ein Blick über die Werkbank hinaus.', description:'Externe Beispiele und Studienmaterial zur Inspiration. Die gezeigten Fremdprojekte stammen von ihren jeweiligen Urhebern.' },
];
TECHNOLOGY_MEDIA.push(
  { id:'roboterpuppe-160-konstruktion', title:'160-cm-Roboterpuppe – Alukonstruktion', chapter:'konzepte', kind:'image', src:robot160, dateLabel:'Eigene Konstruktion · 160 cm', label:'Innenkonstruktion', credit:'Innenkonstruktion aus dem eigenen Modell «Girlrobot 241128», ohne äussere Körperhülle. Aluminiumdarstellung als Materialstudie; die Roboterpuppe ist in Entwicklung.' },
  ...ROBOT_REFERENCE_MEDIA, ...RAPTOR_RESEARCH_MEDIA,
);
