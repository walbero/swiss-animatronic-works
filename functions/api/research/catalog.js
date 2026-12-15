const jsonResponse = (data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...headers}});
import { consumerLab } from './consumer-lab.js';

const yt = query => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
const item = (title, source, href, youtubeId) => ({ title, source, href, youtubeId });

const groups = [
  {
    title: 'Ein Blick ueber die Werkbank hinaus',
    items: [
      item('Re: Mein Roboter und ich - ARTE', 'Offizielle ARTE-Dokumentation', 'https://www.arte.tv/de/videos/130406-001-A/re-mein-roboter-und-ich/'),
      item('Gustav Hoegen: The Robotics and Animatronics Behind Star Wars & Alien', 'Wevolver / Syntiant auf YouTube', 'https://www.youtube.com/watch?v=HbpDhZQ7wD4&t=1645s', 'HbpDhZQ7wD4'),
      item('Gustav Hoegen: Animatronics Showreel 2020', 'Gustav Hoegen / Biomimic Studio auf YouTube', 'https://www.youtube.com/watch?v=TLFxlOaKtUE', 'TLFxlOaKtUE'),
      item('Chris Clarke Hi Res Showreel Pt2', 'Chris Clarke auf YouTube', 'https://www.youtube.com/watch?v=6yHYJ2BWWxE', '6yHYJ2BWWxE'),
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
      item('The Story Behind Mona - Christoph Kohstall / Kind Humanoid', 'Originalvideo auf YouTube', 'https://www.youtube.com/watch?v=z0w7haUsl7M', 'z0w7haUsl7M'),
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
      item('Jurassic World: Building the Apatosaurus', 'Legacy Effects auf YouTube', 'https://www.youtube.com/watch?v=jfcqQf61S-k', 'jfcqQf61S-k'),
      item('Zylinder und Anlenkung fuer einen Animatronic-Raptor', 'YouTube-Suche', yt('animatronic dinosaur cylinder actuator linkage mechanism')),
      item('Velociraptor im Groessenvergleich', 'Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Vraptor_Scale.svg'),
      item('Velociraptor - Anatomie und Skelett', 'Dinodata', 'https://www.dinodata.de/animals/dinosaurs/pages_v/velociraptor.php'),
      item('Deinonychus im NHM Wien - Vergleich', 'Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Deinonychus_im_NHM_Wien.JPG'),
      item('Deinonychus-Schaedel - Vergleichsmaterial', 'Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:FMNH_Deinonychus_Skull.JPG'),
      item('Raptor-Mechanik, Gelenke, Hebel und Steuerung', 'YouTube-Suche', yt('animatronic dinosaur internal mechanism joints levers control')),
    ],
  },
];

export async function onRequestGet({ request }) {
  const acknowledged=(request.headers.get('cookie')||'').split(';').some(value=>value.trim()==='saw_research_notice=1');
  if(!acknowledged)return jsonResponse({error:'Bitte zuerst den Rechte- und Nutzungshinweis bestätigen.'},403);
  return jsonResponse({ groups, consumerLab });
}
