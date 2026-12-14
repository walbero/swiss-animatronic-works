import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Research.css';

export default function Research() {
  const [password, setPassword] = useState('');
  const [groups, setGroups] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  async function loadCatalog() {
    setLoading(true);
    try {
      const response = await fetch('/api/research/catalog', { credentials: 'same-origin' });
      if (response.ok) {
        const data = await response.json();
        setGroups(data.groups || []);
        setAuthenticated(true);
        setMessage('');
      } else if (response.status === 503) {
        setMessage('Der geschuetzte Bereich ist noch nicht fertig eingerichtet.');
      } else {
        setAuthenticated(false);
      }
    } catch {
      setMessage('Der geschuetzte Bereich ist zurzeit nicht erreichbar.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadCatalog(); }, []);

  async function signIn(event) {
    event.preventDefault();
    setMessage('');
    try {
      const response = await fetch('/api/research/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(data.error || 'Das Passwort stimmt nicht.');
        return;
      }
      setPassword('');
      await loadCatalog();
    } catch {
      setMessage('Anmeldung nicht moeglich. Bitte spaeter erneut versuchen.');
    }
  }

  async function signOut() {
    await fetch('/api/research/logout', { method: 'POST', credentials: 'same-origin' });
    setAuthenticated(false);
    setGroups([]);
  }

  return <main className="research-page">
    <header className="research-hero">
      <p className="shop-eyebrow">Swiss Animatronic Works - Eigene Recherche</p>
      <h1>Inspiration und Quellen.</h1>
      <p>Fremde Filme und Bildreferenzen liegen hier als Verweise auf ihre Originalquellen. Sie werden nicht auf dieser Website hochgeladen.</p>
    </header>
    {loading && <p className="research-status" role="status">Bereich wird geprueft ...</p>}
    {!loading && !authenticated && <section className="research-login" aria-labelledby="research-login-title">
      <h2 id="research-login-title">Passwortgeschuetzter Bereich</h2>
      <p>Nur fuer Daniel und Personen, mit denen er das Passwort teilt.</p>
      <form onSubmit={signIn}>
        <label htmlFor="research-password">Passwort</label>
        <input id="research-password" type="password" autoComplete="current-password" value={password} onChange={event=>setPassword(event.target.value)} required />
        <button type="submit">Zugang pruefen</button>
      </form>
      {message && <p className="research-message" role="status">{message}</p>}
      <p className="research-note">Der Passwortschutz wird serverseitig geprueft.</p>
    </section>}
    {!loading && authenticated && <>
      <div className="research-toolbar"><p>Du bist im geschuetzten Recherchebereich. Die Verweise oeffnen jeweils die Originalquelle.</p><button type="button" onClick={signOut}>Abmelden</button></div>
      <div className="research-groups">{groups.map(group=><section className="research-group" key={group.title}><h2>{group.title}</h2><div className="research-links">{group.items.map(item=><a className="research-link-card" key={item.title} href={item.href} target="_blank" rel="noopener noreferrer">{item.youtubeId&&<img src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`} alt="" loading="lazy"/>}<span>{item.title}</span><small>{item.source}</small></a>)}</div></section>)}</div>
    </>}
    <footer className="research-footer"><Link to="/technology">Zur oeffentlichen Technikseite</Link></footer>
  </main>;
}
