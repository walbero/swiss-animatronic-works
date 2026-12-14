import { hasSession, jsonResponse } from '../../_utils/research-auth.js';

const yt = query => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
const item = (title, source, href, youtubeId) => ({ title, source, href, youtubeId });

const groups = [
  {
    title: 'Ein Blick ueber die Werkbank hinaus',
    items: [
      item('Mein Roboter und ich - ARTE Re:', 'ARTE auf YouTube', 'https://www.youtube.com/watch?v=HWpMq8gQ4GI', 'HWpMq8gQ4GI'),
      item('Gustav Hoegen: The Robotics and Animatronics Behind Star Wars & Alien', 'Wevolver / Syntiant auf YouTube', 'https://www.youtube.com/watch?v=HbpDhZQ7wD4&t=1645s', 'HbpDhZQ7wD4'),
      item('Chris Clarke - Creature Effects und Animatronics', 'YouTube-Suche', yt('Chris Clarke animatronics creature effects')),
      item('Gary Willett - Formenbau und Animatronics', 'YouTube-Suche', yt('Gary Willett Animatronics Formenbau')),
      item('Amodino China - Dinosaurier-Animatronics', 'YouTube-Suche', yt('Amodino China animatronic dinosaur')),
      item('Galaxus Fufu', 'YouTube-Suche', yt('Galaxus Fufu Werbefilm')),
      item('Disney Imagineering - Olaf, der Robotercharakter', 'The Walt Disney Company', 'https://thewaltdisneycompany.org/news/olaf-robotic-character/index.html'),
      item('Project Kiwi / Groot', 'YouTube', 'https://www.youtube.com/watch?v=6spi7nBqrro', '6spi7nBqrro'),
      item('Adam Savage bringt Grogu zum Leben', 'YouTube - Tested', 'https://www.youtube.com/watch?v=pX74MJjqB4k', 'pX74MJjqB4k'),
    ],
  },
  {
    title: 'Robotergaze und Bewegung',
    items: [
      item('Interactive and Realistic Robot Gaze', 'Disney Research - YouTube-Suche', yt('Disney Research Interactive and Realistic Robot Gaze')),
      item('Wie Roboter Bewegung lernen', '60 Minutes - YouTube-Suche', yt('60 Minutes how robots learn movement humanoid robot')),
      item('Roboter auf der Buehne', 'YouTube-Suche', yt('humanoid robot stage performance demonstration')),
      item('Bewegung als Vorbild', 'Space and Technology - YouTube-Suche', yt('Space and Technology robot movement reference')),
    ],
  },
  {
    title: 'Gesichtsmechanik und austauschbare Gesichter',
    items: [
      item('IRON - Gesicht und Mechanik', 'Xpeng IRON - YouTube-Suche', yt('XPeng IRON robot face mechanism')),
      item('Gesichtsmechanik - Innenansicht', 'YouTube-Suche', yt('animatronic face mechanism inside robot mask movement')),
      item('Austauschbare Gesichter', 'Realbotix - YouTube-Suche', yt('Realbotix modular interchangeable faces robot')),
      item('Realbotix - Figuren und Bauformen', 'Realbotix - YouTube-Suche', yt('Realbotix robots humanoid faces')),
      item('Von der Gesichtsmaske zur Mechanik', 'YouTube-Suche', yt('robot face mask mechanism animatronic face reveal')),
    ],
  },
  {
    title: 'Velociraptor, Zylinder und Innenkonstruktion',
    items: [
      item('Raptor - bewegliche Innenkonstruktion', 'YouTube-Suche', yt('Animatronics Fans Everywhere Jerry Huang Dinosaur Internal Skeleton Structure')),
      item('Zylinder und Anlenkung fuer einen Animatronic-Raptor', 'YouTube-Suche', yt('animatronic dinosaur cylinder actuator linkage mechanism')),
      item('Velociraptor im Groessenvergleich', 'Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Vraptor_Scale.svg'),
      item('Velociraptor - Anatomie und Skelett', 'Dinodata', 'https://www.dinodata.de/animals/dinosaurs/pages_v/velociraptor.php'),
      item('Deinonychus im NHM Wien - Vergleich', 'Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Deinonychus_im_NHM_Wien.JPG'),
      item('Deinonychus-Schaedel - Vergleichsmaterial', 'Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:FMNH_Deinonychus_Skull.JPG'),
      item('Raptor-Mechanik, Gelenke, Hebel und Steuerung', 'YouTube-Suche', yt('animatronic dinosaur internal mechanism joints levers control')),
    ],
  },
];

export async function onRequestGet({ request, env }) {
  if (!await hasSession(request, env)) return jsonResponse({ error: 'Anmeldung erforderlich.' }, 401);
  return jsonResponse({ groups });
}
