import robot160 from '../assets/shop/roboterpuppe-160-cm-freigestellt.png';

const base = '/media/technik/';
const video = (id, title, date, dateLabel) => ({ id, title, date, dateLabel, chapter: '2020', kind: 'video', src: `${base}${id}.mp4`, poster: `${base}${id}-poster.jpg`, credit: 'Eigene Werkstattaufnahme - frueher Prototyp' });
const photo = (id, title) => ({ id, title, date: `${id.slice(0,4)}-${id.slice(4,6)}-${id.slice(6,8)}`, chapter: '2022', kind: 'image', src: `${base}${id}.jpg`, credit: 'Eigene Werkstattaufnahme - Entwicklungsstand 2022' });

export const TECHNOLOGY_MEDIA = [
  video('VID_20200407_133547', 'Die ersten Versuche am offenen Kopf', '2020-04-07', '7. April 2020'),
  video('VID_20200407_133618', 'Frueher Mechaniktest - zweite Aufnahme', '2020-04-07', '7. April 2020'),
  video('VID_20200407_133634', 'Frueher Mechaniktest - Detail', '2020-04-07', '7. April 2020'),
  video('VID_20200410_110036', 'Der Kopf auf dem Pruefstand', '2020-04', 'April 2020'),
  video('VID_20200410_110055', 'Weitere Versuche mit dem Kopfprototyp', '2020-04', 'April 2020'),
  photo('20220131_183712', 'Figur auf dem Pruefstand'),
  photo('20220131_183731', 'Aufbau von Kopf, Rumpf und Armen'),
  photo('20220201_161539', 'Mechanik und Figur am Werkstatttisch'),
  photo('20220218_143517', 'Einblick in die Kopfmechanik'),
  photo('20220222_152157', 'Servos und Halterungen im Kopf'),
  { ...video('20220222_152218', 'Kopfmechanik im Werkstattversuch', '2022-02-22', '22. Februar 2022'), chapter: '2022', credit: 'Eigene Werkstattaufnahme - Entwicklungsstand 2022' },
  photo('20220224_153646', 'Kopfmechanik mit Anlenkung'),
  photo('20220224_155317', 'Charakterkoepfe und Koerperteile'),
  photo('20220224_160127', 'Schalen und Gelenkteile'),
  photo('20220306_134539', 'Vorbereitung fuer den Formenbau'),
  photo('20220308_120147', 'Abformungen auf der Werkbank'),
  photo('20220313_104400', 'Formenbau fuer einzelne Koerperteile'),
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
    ['img_8234', 'Arbeitsinsel und Werkstattuebersicht'],
    ['img_8235', 'Materiallager und Arbeitsbereiche'],
    ['img_8236', 'Ein Blick durch die Werkstatt'],
  ].map(([id, title]) => ({ id: `${id}-werkstatt-2026`, title, date: '2026-11-22', chapter: '2026', kind: 'image', src: `${base}${id}-werkstatt-2026.jpg`, credit: 'Eigene Werkstattaufnahme - 22. November 2026' })),
  ...[
    ['konzept-proportionen.png', 'Proportionen und Bauraum'],
    ['konzept-antrieb.png', 'Studie zur Antriebsversorgung'],
    ['konzept-elektronik.png', 'Visualisierung der Elektronik'],
    ['konzept-akku-1.png', 'Studie zur Akkuanordnung'],
    ['konzept-akku-2.png', 'Alternative Akkuanordnung'],
    ['konzept-akku-3.png', 'Bauraum fuer mehrere Akkupacks'],
  ].map(([file, title]) => ({ id: file.slice(0, -4), title, chapter: 'konzepte', kind: 'image', src: base + file, credit: 'Eigene Konzeptillustration - kein fertiges Produkt' })),
  { id: 'roboterpuppe-160-konstruktion', title: '160-cm-Roboterpuppe - Alukonstruktion', chapter: 'konzepte', kind: 'image', src: robot160, dateLabel: 'Eigene Konstruktion - 160 cm', label: 'Innenkonstruktion', credit: 'Innenkonstruktion aus dem eigenen Modell Girlrobot 241128; die Roboterpuppe ist in Entwicklung.' },
];

export const TECHNOLOGY_CHAPTERS = [
  { id: 'einblicke', label: 'Einblicke', title: 'Von der Idee zur Bewegung.', description: 'Eigene Entwicklung: erste Versuche am Kopf, Formenbau und Werkstattaufnahmen.' },
  { id: '2020', label: '2020 - Anfaenge', title: 'Am Anfang stand der Versuch.', description: 'Eigene Werkstattvideos von den ersten Kopfprototypen und Mechanikversuchen.' },
  { id: '2022', label: '2022 - Werkstatt', title: 'Formen. Bauen. Ausprobieren.', description: 'Eigene Werkstattaufnahmen: Kopfmechanik, Schalen, Formenbau, Servos und Versuchsaufbauten.' },
  { id: '2026', label: '2026 - Werkstatt', title: 'Ein Blick in unsere Werkstatt.', description: 'Eigene Aufnahmen von Arbeitsplaetzen, Werkzeugwand und Materiallager.' },
  { id: 'konzepte', label: 'Konzeptstudien', title: 'Ideen fuer die naechsten Schritte.', description: 'Eigene Visualisierungen zu Proportionen, Bauraum, Elektronik und Energieversorgung.' },
];
