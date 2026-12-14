import { useState } from 'react';
import './ConsumerLab.css';

const money = value => new Intl.NumberFormat('de-CH',{style:'currency',currency:'CHF',maximumFractionDigits:0}).format(value);
function Diagram({letter,title,children}){return <section className="rcl-diagram"><header><span>{letter}</span><h2>{title}</h2></header>{children}</section>;}

function Position({data}){
  const left=82,right=750,top=42,bottom=350,x=v=>left+v/5*(right-left),y=v=>bottom-v/5*(bottom-top);
  return <><div className="rcl-scroll"><svg viewBox="0 0 800 425" className="rcl-scatter" role="img" aria-label="Hypothetische SAW-Positionierung: praktischer Alltagsnutzen und emotionale Interaktionsfähigkeit, qualitative Skalen von 0 bis 5.">
    <title>Strategische Hypothese, keine gemessenen Produktbewertungen</title>
    {[0,1,2,3,4,5].map(n=><g key={n}><line className="rcl-grid" x1={left} x2={right} y1={y(n)} y2={y(n)}/><line className="rcl-grid" x1={x(n)} x2={x(n)} y1={top} y2={bottom}/><text x={x(n)} y={bottom+19} textAnchor="middle">{n}</text><text x={left-12} y={y(n)+4} textAnchor="end">{n}</text></g>)}
    <line className="rcl-axis" x1={left} x2={right} y1={bottom} y2={bottom}/><line className="rcl-axis" x1={left} x2={left} y1={top} y2={bottom}/>
    <text x="416" y="415" textAnchor="middle">Praktischer Alltagsnutzen · gering bis hoch</text><text transform="translate(20 195) rotate(-90)" textAnchor="middle">Emotionale Interaktionsfähigkeit · gering bis hoch</text>
    {data.position.map(p=><g key={p.id} className={p.id==='morpho'?'rcl-point rcl-point--morpho':'rcl-point'} tabIndex="0"><title>{p.name}: Alltagsnutzen {p.x}/5; emotionale Interaktion {p.y}/5. {p.note}</title>{p.id==='morpho'&&<circle className="rcl-halo" cx={x(p.x)} cy={y(p.y)} r="22"/>}<circle cx={x(p.x)} cy={y(p.y)} r={p.id==='morpho'?10:8}/><text x={x(p.x)+12} y={y(p.y)-9}>{p.name}</text></g>)}
  </svg></div><p className="rcl-note"><strong>Strategische Hypothese:</strong> qualitative SAW-Einschätzungen; keine gemessenen Bewertungen und kein belegter Wettbewerbsvorteil.</p></>;
}

function Heatmap({data}){
  return <><div className="rcl-scroll"><table className="rcl-heat"><caption>Vorgeschlagene qualitative Gewichtung · 1 bis 5</caption><thead><tr><th>Bedürfnis</th><th>Orkan</th><th>Mary</th><th>Jakob</th></tr></thead><tbody>{data.needs.map(([name,...scores])=><tr key={name}><th scope="row">{name}</th>{scores.map((v,i)=><td key={i} style={{background:`rgba(230,186,99,${.1+v*.13})`}} title={`${['Orkan','Mary','Jakob'][i]} · ${name}: ${v} von 5`}>{v}</td>)}</tr>)}</tbody></table></div><p className="rcl-note">Aus Filmbeispielen abgeleitete SAW-Arbeitshypothesen. Keine Messung der Personen und keine Befragungsdaten.</p></>;
}

function Priorities({data}){return <div className="rcl-bars">{data.priorities.map(([name,v])=><div className="rcl-bar-row" key={name} title={`${name}: ${v}/5, vorgeschlagene Entwicklungspriorität`}><span>{name}</span><i><b style={{width:`${v*20}%`}}/></i><strong>{v}/5</strong></div>)}</div>;}

function Prices({data}){
  const [mode,setMode]=useState('original');
  const chf=price=>price.currency==='CHF'?price.amount:price.currency==='EUR'?price.amount*data.fx.eurChf:price.amount*data.fx.eurChf/data.fx.usdPerEur;
  const maxChf=Math.max(...data.prices.map(chf));
  const localMax={EUR:4000,CHF:1500,USD:5000};
  return <><div className="rcl-switch"><button aria-pressed={mode==='original'} onClick={()=>setMode('original')}>Originalwährungen</button><button aria-pressed={mode==='chf'} onClick={()=>setMode('chf')}>In CHF umgerechnet</button></div><div className="rcl-prices">{data.prices.map(p=><article key={p.name} title={`${p.name}: ${p.label}; ${p.basis}`}><div><strong>{p.name}</strong><span>{p.label}</span></div><i><b style={{width:`${Math.max(3,(mode==='chf'?chf(p)/maxChf:p.amount/localMax[p.currency])*100)}%`}}/></i><strong className="rcl-value">{mode==='chf'?money(chf(p)):`${p.currency} ${new Intl.NumberFormat('de-CH').format(p.amount)}`}</strong><small>{p.basis}{mode==='chf'&&p.currency!=='CHF'?` · ${money(chf(p))} am ${data.fx.date}`:''}</small></article>)}</div><p className="rcl-note">Originalwährungen sind nicht direkt vergleichbar. Umrechnung: 1 EUR = CHF {data.fx.eurChf}; 1 EUR = USD {data.fx.usdPerEur}. <a href={data.fx.source} target="_blank" rel="noreferrer">EZB-Referenzkurse, {data.fx.date}</a>. Verschiedene Produktkategorien, Leistungsumfänge und Preisarten; keine aktuellen Loona- oder AV1-Angebote.</p></>;
}

function Fields({data}){return <div className="rcl-tree"><div className="rcl-root"><strong>SWISS ANIMATRONIC WORKS</strong><span>Soziale Robotik und lebendige Charaktere</span></div><div className="rcl-branches">{data.fields.map(field=><article className={field.name.endsWith('Companion')?'rcl-field rcl-field--primary':'rcl-field'} key={field.name}><h3>{field.name}</h3><p>{field.purpose}</p><strong>{field.role}</strong></article>)}</div></div>;}

function Timeline({data}){return <div className="rcl-timeline">{data.timeline.map(([time,observation,need,consequence,field])=><details key={time}><summary><time>{time}</time><strong>{observation}</strong></summary><dl><div><dt>Beobachtung</dt><dd>{observation}</dd></div><div><dt>Kundenbedürfnis</dt><dd>{need}</dd></div><div><dt>Produktkonsequenz</dt><dd>{consequence}</dd></div><div><dt>SAW-Geschäftsfeld</dt><dd>{field}</dd></div></dl></details>)}</div>;}

function VideoGallery({videos}){return <section className="rcl-videos" aria-labelledby="rcl-videos-title"><header><p>ORIGINALPLAYER · NACH DEM RECHTEHINWEIS</p><h2 id="rcl-videos-title">Filme und Werkstatt-Inspiration</h2><p>YouTube-Videos laufen über den Originalplayer; die ARTE-Dokumentation öffnet auf der ARTE-Originalseite. SAW hostet keine Filmkopien.</p></header><div className="rcl-video-grid">{videos.map(video=><article className="rcl-video-card" key={video.title}><div className="rcl-video-frame">{video.type==='link'?<a className="rcl-external-player" href={video.href} target="_blank" rel="noopener noreferrer"><span>ARTE · ORIGINALQUELLE</span><strong>{video.note} ↗</strong></a>:<iframe title={video.title} src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/>}</div><h3>{video.title}</h3><p>{video.creator}</p><a href={video.href} target="_blank" rel="noopener noreferrer">{video.note} ↗</a></article>)}</div><p className="rcl-note">Externe Player und Videos können je nach Land, Anbieter oder Einbettungseinstellung nicht verfügbar sein.</p></section>;}

export default function ConsumerLab({data}){
  return <main className="rcl-page"><header className="rcl-intro"><p>SAW CONSUMER LAB · REFERENZSTUDIE 001</p><h1>Re: Mein Roboter und ich</h1><p>ARTE · ZDF-Produktion, Deutschland 2026 · Sendung vom 30. November 2026 · ARTE führt die Laufzeit mit 31 Minuten.</p><p>Die Dokumentation zeigt Orkan Bärenfänger (43), Mary Severyn (73) und Jakob (14). Der Roboterhund heisst Loona; Mary tauft ihren Pflegeheimroboter Charlie.</p><a href={data.film.url} target="_blank" rel="noreferrer">Originaldokumentation auf ARTE öffnen</a></header>
    <VideoGallery videos={data.videos||[]}/>
    <Diagram letter="A" title="Strategische Marktpositionierung"><Position data={data}/></Diagram><Diagram letter="B" title="Kundenbedürfnisse nach Zielgruppe"><Heatmap data={data}/></Diagram><Diagram letter="C" title="Entwicklungsprioritäten für Morpho"><Priorities data={data}/><p className="rcl-note">Vorgeschlagene Produktprioritäten gemäss KISS und dem Zielpreis; keine erhobenen Präferenzwerte.</p></Diagram><Diagram letter="D" title="Preispositionierung"><Prices data={data}/></Diagram><Diagram letter="E" title="Die drei Geschäftsfelder"><Fields data={data}/></Diagram><Diagram letter="F" title="Film-Timeline"><Timeline data={data}/><p className="rcl-note">Zusammenfassungen nach dem bereitgestellten Transkript, keine wörtlichen Zitate. Beobachtungen, daraus abgeleitete Produktideen und Marktdaten sind getrennt ausgewiesen.</p></Diagram>
    <footer className="rcl-legal"><h2>Rechte- und Nutzungsnotiz</h2><p>{data.rightsNotice}</p><p>Die Verweise führen zu externen Originalseiten. Swiss Animatronic Works beansprucht keine Rechte an dort gezeigtem Film, Ton, Bildmaterial, Kunst oder Figuren und macht sich externe Inhalte nicht zu eigen. Der Hinweis dokumentiert Zweck und Rechtezuordnung; er erteilt keine Lizenz und ersetzt keine notwendige Zustimmung oder rechtliche Prüfung.</p><a href="https://www.ige.ch/de/etwas-schuetzen/urheberrecht/ein-werk-nutzen/urheberrecht-im-internet" target="_blank" rel="noreferrer">Eidgenössisches Institut für Geistiges Eigentum: Urheberrecht im Internet</a></footer>
  </main>;
}
