import { useState } from 'react';
import { Link } from 'react-router-dom';
import ConsumerLab from './ConsumerLab.jsx';
import './Research.css';

export default function Research() {
  const [groups,setGroups]=useState([]);
  const [consumerLab,setConsumerLab]=useState(null);
  const [message,setMessage]=useState('');
  const [loading,setLoading]=useState(false);
  const [accepted,setAccepted]=useState(false);

  async function openResearch() {
    setLoading(true);setMessage('');
    try {
      const acknowledgement=await fetch('/api/research/acknowledge',{method:'POST',credentials:'same-origin'});
      if(!acknowledgement.ok) throw new Error('Der Nutzungshinweis konnte nicht bestätigt werden.');
      const response=await fetch('/api/research/catalog',{credentials:'same-origin'});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||'Die Recherche kann gerade nicht geladen werden.');
      setGroups(data.groups||[]);setConsumerLab(data.consumerLab||null);setAccepted(true);
    } catch(error) { setMessage(error.message||'Die Recherche ist zurzeit nicht erreichbar.'); }
    finally { setLoading(false); }
  }

  return <div className="research-page">
    <header className="research-hero">
      <p className="shop-eyebrow">Swiss Animatronic Works · Recherche und Quellen</p>
      <h1>Inspiration, Studium und eigene Recherche.</h1>
      <p>Fremde Filme werden nicht auf SAW hochgeladen. Nach dem Rechtehinweis können ausgewählte Originalvideos über die offiziellen Player ihrer Anbieter angesehen werden.</p>
    </header>
    <section className="research-notice" aria-labelledby="research-notice-title">
      <h2 id="research-notice-title">Hinweis zu Rechten und Nutzung</h2>
      <p>Dieser Bereich dient ausschliesslich der persönlichen Inspiration, dem Studium und der Recherche. Swiss Animatronic Works beansprucht keine Rechte an fremdem Film, Ton, Bildmaterial, Kunst oder dargestellten Figuren. Es werden keine Medienkopien hochgeladen. Ausgewählte Videos werden nach dem Öffnen über die offiziellen Player von ARTE oder YouTube geladen; weitere Inhalte sind direkt mit ihren Originalquellen verlinkt.</p>
      <p>Die Rechte verbleiben bei den jeweiligen Urheberinnen, Urhebern und Rechteinhabern. Die Wiedergabe erfolgt bei den Anbietern; dabei können Daten an ARTE oder YouTube übertragen werden. SAW macht sich externe Inhalte nicht zu eigen und übernimmt keine redaktionelle Verantwortung für externe Seiten. Dieser Hinweis dokumentiert Zweck und Rechtezuordnung; er erteilt keine Lizenz und stellt keine rechtliche Haftungsfreistellung dar.</p>
      <a href="https://www.ige.ch/de/etwas-schuetzen/urheberrecht/ein-werk-nutzen/urheberrecht-im-internet" target="_blank" rel="noreferrer">Eidgenössisches Institut für Geistiges Eigentum: Urheberrecht im Internet</a>
      {!accepted&&<button type="button" className="research-accept" disabled={loading} onClick={openResearch}>{loading?'Quellen werden geladen …':'Hinweis gelesen – persönliche Recherche öffnen'}</button>}
      {message&&<p className="research-message" role="status">{message}</p>}
    </section>
    {accepted&&<>
      {consumerLab&&<ConsumerLab data={consumerLab}/>}
      <div className="research-groups">{groups.map(group=><section className="research-group" key={group.title}><h2>{group.title}</h2><div className="research-links">{group.items.map(item=><a className="research-link-card" key={item.title} href={item.href} target="_blank" rel="noopener noreferrer"><span>{item.title}</span><small>{item.source} · Originalquelle öffnen</small></a>)}</div></section>)}</div>
    </>}
    <footer className="research-footer"><Link to="/technology">Zur öffentlichen Technikseite</Link></footer>
  </div>;
}
