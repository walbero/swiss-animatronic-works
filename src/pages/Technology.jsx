import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FEATURED_TECHNOLOGY_FILM, TECHNOLOGY_CHAPTERS, TECHNOLOGY_MEDIA } from '../data/technology-media';
import './Shop.css';
import './Technology.css';

const PAGE_SIZE = 6;
const dateFormat = new Intl.DateTimeFormat('de-CH', { day:'numeric', month:'long', year:'numeric' });
function dateLabel(item) { return item.dateLabel || (item.date ? dateFormat.format(new Date(item.date+'T12:00:00')) : item.chapter === 'konzepte' ? 'Konzeptstudie' : 'Fremdreferenz'); }
function FilmIcon() { return <svg className="tech-film-icon" viewBox="0 0 80 60" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="4" width="72" height="52" rx="8"/><path d="m33 19 20 11-20 11Z"/></svg>; }
function YouTubeFilm({ item }) {
  const [playback, setPlayback] = useState(null);
  const start = playback?.start ?? null;
  const play = seconds => setPlayback(previous => ({ start: seconds, key: (previous?.key || 0) + 1 }));
  const fromBeginning = 'https://www.youtube.com/watch?v=' + item.youtubeId;
  return <div className="tech-youtube">
    <div className="tech-youtube-player">{start === null ? <button type="button" className="tech-youtube-poster" onClick={() => play(0)} aria-label={`${item.title} von Anfang an abspielen`}>
      <img src={item.poster} alt=""/><span className="tech-play" aria-hidden="true">▶</span><span className="tech-youtube-play-label">Film abspielen</span>
    </button> : <iframe key={playback.key} src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&start=${start}&rel=0`} title={item.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>}</div>
    <div className="tech-youtube-actions"><button type="button" onClick={() => play(0)}>Von Anfang an</button><button type="button" onClick={() => play(item.startSeconds)}>Ab 27:25 ansehen</button><a href={start === 0 ? fromBeginning : item.href} target="_blank" rel="noreferrer">Auf YouTube ansehen</a></div>
  </div>;
}
function MediaCard({ item, milestone, onOpen }) {
  const isVideo = item.kind === 'video' || item.kind === 'youtube';
  return <button type="button" className={`tech-card${milestone?' tech-card--milestone':''}`} onClick={()=>onOpen(item)} aria-label={`${item.title} – ${isVideo?'Video abspielen':'ansehen'}`}>
    <div className="tech-card-image">{item.kind==='link'?<FilmIcon/>:<img src={item.poster || item.src} alt="" loading="lazy" decoding="async"/>}
      {isVideo&&<span className="tech-play" aria-hidden="true">▶</span>}
      <span className="tech-kind">{item.label || (item.kind==='video'?'Video':item.kind==='link'?'Externer Film':item.chapter==='konzepte'?'Konzept':item.chapter==='referenzen'?'Fremdreferenz':'Werkstattfoto')}</span></div>
    <div className="tech-card-copy"><p>{milestone || dateLabel(item)}</p><h2>{item.title}</h2>{item.statement&&<p className="tech-film-statement">{item.statement}</p>}<span>{isVideo?'Video abspielen':item.kind==='link'?'Originalfilm ansehen':'Aufnahme öffnen'} ↗</span></div>
  </button>;
}

export default function Technology() {
  const [params,setParams] = useSearchParams();
  const [page,setPage] = useState(0);
  const chapter = TECHNOLOGY_CHAPTERS.find(item=>item.id===params.get('bereich')) || TECHNOLOGY_CHAPTERS[0];
  const selected = TECHNOLOGY_MEDIA.find(item=>item.id===params.get('aufnahme'));
  const dialogRef = useRef(null);
  const items = TECHNOLOGY_MEDIA.filter(item=>item.chapter===chapter.id);
  const pages = Math.max(1,Math.ceil(items.length/PAGE_SIZE));
  const safePage = Math.min(page,pages-1);
  const shown = items.slice(safePage*PAGE_SIZE,(safePage+1)*PAGE_SIZE);
  const open = item => setParams(previous=>{const next=new URLSearchParams(previous);next.set('aufnahme',item.id);return next;});
  const close = () => { if(params.has('aufnahme'))setParams(previous=>{const next=new URLSearchParams(previous);next.delete('aufnahme');return next;},{replace:true}); };
  const selectChapter = id => {setPage(0);setParams(id==='einblicke'?{}:{bereich:id});};
  const selectedFamily = selected ? TECHNOLOGY_MEDIA.filter(item=>item.chapter===selected.chapter) : [];
  const selectedIndex = selectedFamily.findIndex(item=>item.id===selected?.id);

  useEffect(()=>{
    const dialog=dialogRef.current;
    if(selected&&!dialog.open)dialog.showModal();
    else if(!selected&&dialog.open)dialog.close();
  },[selected]);
  useEffect(()=>{
    const previousTitle=document.title,previousLanguage=document.documentElement.lang;
    document.title='Technik · Swiss Animatronic Works';document.documentElement.lang='de-CH';
    return()=>{document.title=previousTitle;document.documentElement.lang=previousLanguage;};
  },[]);

  return <main className="tech-page">
    <header className="shop-intro tech-intro"><div><p className="shop-eyebrow">Swiss Animatronic Works · {chapter.id==='impressionen'?'Impressionen':'Technik'}</p><h1>Wie Charakter<em>Bewegung bekommt.</em></h1></div><p className="shop-intro-copy">{chapter.id==='impressionen'?'Externe Filmbeispiele zur Inspiration. Die gezeigten Figuren sind keine eigenen Produkte von Swiss Animatronic Works.':'Kopfmechanik, Formenbau und Steuerung – Einblicke in die Entwicklung unserer Figuren.'}</p></header>
    <div className="tech-tabs" role="navigation" aria-label="Technikbereiche">{TECHNOLOGY_CHAPTERS.map(item=><button type="button" key={item.id} aria-pressed={chapter.id===item.id} onClick={()=>selectChapter(item.id)}>{item.label}</button>)}</div>
    <section className="tech-collection" aria-label={chapter.label}>
      <div className="tech-collection-heading"><div><h2>{chapter.title}</h2><p>{chapter.description}</p></div>{chapter.id!=='einblicke'&&<span className="tech-count">{items.length} Einblicke</span>}</div>
      {chapter.id==='einblicke'&&<article className="tech-featured-film" aria-labelledby="tech-featured-title"><YouTubeFilm item={FEATURED_TECHNOLOGY_FILM}/><div className="tech-featured-copy"><p className="shop-eyebrow">Besonderer Filmtipp · Gustav Hoegen</p><h2 id="tech-featured-title">Die Kunst, Filmwesen zum Leben zu erwecken.</h2><p>{FEATURED_TECHNOLOGY_FILM.description}</p><p className="tech-featured-source">Quelle: <a href={FEATURED_TECHNOLOGY_FILM.href} target="_blank" rel="noreferrer">{FEATURED_TECHNOLOGY_FILM.title}</a> · Wevolver / Syntiant · 19. Februar 2021 · Englisch</p></div></article>}
      {chapter.id==='einblicke'?<div className="tech-grid tech-grid--highlights">
        <MediaCard item={TECHNOLOGY_MEDIA.find(item=>item.id==='VID_20200407_133547')} milestone="7. April 2020 · Die Anfänge" onOpen={open}/>
        <MediaCard item={TECHNOLOGY_MEDIA.find(item=>item.id==='20220222_152218')} milestone="2022 · Die Entwicklung geht weiter" onOpen={open}/>
        <MediaCard item={TECHNOLOGY_MEDIA.find(item=>item.id==='img_8234-werkstatt-2026')} milestone="2026 · Ein Blick in die Werkstatt" onOpen={open}/>
      </div>:<div className={`tech-grid${shown.length<=3?' tech-grid--highlights':''}`}>{shown.map(item=><MediaCard key={item.id} item={item} onOpen={open}/>)}</div>}
    </section>
    <footer className="tech-footer"><p>{chapter.footer || (chapter.id==='referenzen'?'Inspiration und Quellen · externe Projekte.':chapter.id==='konzepte'?'Konzeptbilder sind als Entwürfe gekennzeichnet.':'Historische Werkstattaufnahmen · der jeweilige Entwicklungsstand ist angegeben.')} <Link to="/shop">Figuren entdecken ↗</Link></p>
      {pages>1&&<div className="shop-pagination" role="group" aria-label="Weitere Technikaufnahmen"><button type="button" disabled={safePage===0} onClick={()=>setPage(safePage-1)}>Zurück</button><span role="status">Seite {safePage+1} von {pages}</span><button type="button" disabled={safePage+1>=pages} onClick={()=>setPage(safePage+1)}>Weitere Aufnahmen</button></div>}
    </footer>
    <dialog ref={dialogRef} className="shop-preview-dialog tech-dialog" aria-labelledby="tech-media-title" onCancel={close} onClose={close} onClick={event=>{if(event.target===event.currentTarget)close();}}>
      {selected&&<section className="shop-preview-content"><header><div><p className="shop-eyebrow">{dateLabel(selected)}</p><h2 id="tech-media-title">{selected.title}</h2></div><button type="button" className="shop-preview-close" aria-label="Technikaufnahme schliessen" onClick={close}>×</button></header>
        <div className="tech-media-view">{selected.kind==='youtube'?<div className="tech-youtube-detail"><YouTubeFilm key={selected.id} item={selected}/><p>{selected.description}</p></div>:selected.kind==='video'?<video key={selected.id} controls playsInline preload="metadata" poster={selected.poster} src={selected.src}>Dein Browser unterstützt dieses Video nicht. <a href={selected.src}>Video öffnen</a></video>:selected.kind==='link'?<div className="tech-external"><FilmIcon/><h3>{selected.description}</h3><a href={selected.href} target="_blank" rel="noreferrer">Originalfilm ansehen ↗</a></div>:<img key={selected.id} src={selected.src} alt={selected.title}/>}</div>
        {selected.statement&&<p className="tech-film-statement">{selected.statement}</p>}
        <div className="tech-media-footer"><p className="shop-preview-note">{selected.credit}{selected.href&&selected.kind!=='link'&&<> · <a href={selected.href} target="_blank" rel="noreferrer">{selected.sourceLabel || 'Originalquelle'} ↗</a></>}{selected.license&&<> · {selected.licenseHref?<a href={selected.licenseHref} target="_blank" rel="noreferrer">{selected.license}</a>:selected.license}</>}{selected.kind==='image'&&<> · <a href={selected.src} target="_blank" rel="noreferrer">Bild in Originalgrösse öffnen</a></>}</p><div className="shop-pagination"><button type="button" disabled={selectedIndex===0} onClick={()=>open(selectedFamily[selectedIndex-1])}>Vorherige</button><span>{selectedIndex+1} / {selectedFamily.length}</span><button type="button" disabled={selectedIndex+1>=selectedFamily.length} onClick={()=>open(selectedFamily[selectedIndex+1])}>Nächste</button></div></div>
      </section>}
    </dialog>
  </main>;
}
