import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useParams, useSearchParams } from "react-router-dom";
import { SHOP_PRODUCTS } from "../data/shop-products";
import { CHARACTER_GROUPS } from "../data/character-groups";
import portraitBounds from "../data/portrait-bounds.json";
import "./Shop.css";

const PAGE_SIZE = 6;
const money = new Intl.NumberFormat("de-CH", { style: "currency", currency: "CHF", maximumFractionDigits: 0 });

function Portrait({ product }) {
  const bounds = portraitBounds[product.id];
  return <div className="shop-card-portrait">{bounds ? <span className="shop-figure-frame" style={{ aspectRatio: `${bounds.w} / ${bounds.h}` }}>
    <img src={product.portrait || product.image} alt="" decoding="async" style={{ width: `${bounds.width / bounds.w * 100}%`, height: `${bounds.height / bounds.h * 100}%`, left: `${-bounds.x / bounds.w * 100}%`, top: `${-bounds.y / bounds.h * 100}%` }}/>
  </span> : <img src={product.portrait || product.image} alt="" decoding="async"/>}</div>;
}

function GroupIcon({ id }) {
  return <svg className="shop-group-icon" viewBox="0 0 100 140" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    {id === "buesten" ? <><path d="M32 51V31a18 18 0 0 1 36 0v20c0 14-8 23-18 23S32 65 32 51Z"/><path d="M40 71v15L17 99v20h66V99L60 86V71M28 129h44M40 43h2m16 0h2M43 59q7 5 14 0"/></>
      : <><rect x="31" y="8" width="38" height="28" rx="8"/><path d="M42 20h2m12 0h2M44 36v10m12-10v10"/><rect x="24" y="46" width="52" height="43" rx="10"/><path d="m23 51-13 8v36m67-44 13 8v36M36 90v35H25m39-35v35h11M42 60h16v13H42Z"/></>}
  </svg>;
}

function GroupCard({ group, base }) {
  const products = SHOP_PRODUCTS.filter(product => product.group === group.id);
  const sample = products.find(product => product.id === group.preview);
  return <Link className="shop-card shop-group-card" to={`${base}/${group.id}`} aria-label={`${group.label} entdecken`}>
    <div className="shop-card-portrait">{sample ? <img src={sample.portrait || sample.image} alt="" decoding="async"/> : <GroupIcon id={group.id}/>}</div>
    <div className="shop-card-copy"><p className="shop-card-type">Figurengruppe</p><h2>{group.label}</h2><p className="shop-card-description">{group.teaser}</p>
      <p className="shop-group-count">{products.length ? `${products.length} ${products.length === 1 ? "Charakter" : "Charaktere"}` : "Individuelle Projekte"}</p><span className="shop-card-action">Bereich entdecken</span></div>
  </Link>;
}

function ProductCard({ product, onPreview }) {
  const contents = <><Portrait product={product}/>
    <div className="shop-card-copy"><p className="shop-card-type">{product.type}</p><h2>{product.name}</h2><p className="shop-card-description">{product.description}</p>
      <div className="shop-card-offer">{product.builder ? <p className="shop-card-price"><span>Beispielpreis ab</span>{money.format(product.examplePrice)}</p> : <p className="shop-card-inquiry">{product.status || "Charaktervorschau"}</p>}
        <span className="shop-card-action">{product.builder ? "Kennenlernen & konfigurieren" : "Vorschau ansehen"}</span></div></div></>;
  return product.builder ? <a className="shop-card shop-card--dragon" href={product.href} aria-label="Fino, kleiner Drache – im 3D-Builder kennenlernen und konfigurieren">{contents}</a>
    : <button className="shop-card" type="button" onClick={() => onPreview(product)} aria-label={`${product.name} – Charaktervorschau ansehen`}>{contents}</button>;
}

export default function Shop() {
  const base = "/shop";
  const pageName = "Webshop";
  const { group: groupId } = useParams();
  const group = CHARACTER_GROUPS.find(item => item.id === groupId);
  const [page, setPage] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const dialogRef = useRef(null);
  const inGroup = SHOP_PRODUCTS.filter(product => product.group === group?.id);
  const products = inGroup;
  const pageCount = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const visibleProducts = products.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);
  const preview = inGroup.find(product => product.id === searchParams.get("figur") && !product.builder);
  const closePreview = () => {
    if (!searchParams.has("figur")) return;
    setSearchParams(previous => { const next = new URLSearchParams(previous); next.delete("figur"); return next; }, { replace: true });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (preview && !dialog.open) dialog.showModal();
    else if (!preview && dialog.open) dialog.close();
  }, [preview]);
  useEffect(() => {
    const previousTitle = document.title, previousLanguage = document.documentElement.lang;
    document.title = `${group?.label || pageName} · Swiss Animatronic Works`;
    document.documentElement.lang = "de-CH"; window.scrollTo(0, 0);
    return () => { document.title = previousTitle; document.documentElement.lang = previousLanguage; };
  }, [pageName, group]);

  return <main className="shop-page" id="webshop">
    <header className="shop-intro"><div><p className="shop-eyebrow">Swiss Animatronic Works · {pageName}</p>
      <h1>{group ? group.title[0] : "Entdecke unsere"}<em>{group ? group.title[1] : "Figurenwelten."}</em></h1></div>
      <p className="shop-intro-copy">{group ? group.description : "Morpho-Roboter, naturwissenschaftliche Animatronics, Büsten und 160-cm-Roboter. Wähle den Bereich für deine nächste Begegnung."}</p></header>

    {group && <div className="shop-group-links" role="navigation" aria-label="Figurengruppen">
      <Link to={base}>Alle Bereiche</Link>{CHARACTER_GROUPS.map(item => <NavLink key={item.id} to={`${base}/${item.id}`}>{item.label}</NavLink>)}
      <p className="shop-result-count" role="status">{products.length ? `${products.length} ${products.length === 1 ? "Figur" : "Figuren"}` : "Individuelle Projekte"}</p>
    </div>}

    {!group ? <section className="shop-grid shop-grid--groups" aria-label="Die vier Figurengruppen">{CHARACTER_GROUPS.map(item => <GroupCard key={item.id} group={item} base={base}/>)}</section>
      : products.length ? <section className={`shop-grid${visibleProducts.length <= 3 ? " shop-grid--single-row" : ""}${products.length === 1 ? " shop-grid--feature" : ""}`} aria-label={`${group.label} im Webshop`}>
        {visibleProducts.map(product => <ProductCard key={product.id} product={product} onPreview={product => setSearchParams({ figur: product.id })}/>)}</section>
      : <section className="shop-empty-state"><GroupIcon id={group.id}/><div><h2>Deine Idee hat hier ihren Platz.</h2><p>Die Charakterauswahl für diesen Bereich stellen wir gerade zusammen. Erzähle uns schon jetzt von deiner Wunschfigur.</p><Link className="shop-contact-action" to="/contact">Projekt anfragen</Link></div></section>}

    <footer className="shop-footer"><p>Unverbindliche Vorschau · Beispielpreise in CHF · noch keine Bestellung oder Zahlung</p>
      {products.length > PAGE_SIZE && <div className="shop-pagination" role="group" aria-label="Weitere Figuren anzeigen"><button type="button" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>Zurück</button><span role="status">Seite {safePage + 1} von {pageCount}</span><button type="button" disabled={safePage + 1 >= pageCount} onClick={() => setPage(safePage + 1)}>Weitere Figuren</button></div>}
    </footer>

    <dialog className="shop-preview-dialog" ref={dialogRef} aria-labelledby="character-preview-title" onCancel={closePreview} onClose={closePreview} onClick={event => { if (event.target === event.currentTarget) closePreview(); }}>
      {preview && <section className="shop-preview-content"><header><div><p className="shop-eyebrow">Charaktervorschau · {group.label}</p><h2 id="character-preview-title">{preview.name}</h2></div><button type="button" className="shop-preview-close" aria-label="Charaktervorschau schliessen" onClick={closePreview}>×</button></header>
        <div className="shop-preview-image"><img src={preview.previewImage || preview.image} alt={preview.previewImage ? `Freigestellte Figurenansicht von ${preview.name}` : `Charakteransichten von ${preview.name}`}/></div><p className="shop-preview-note">{preview.previewNote || "Charakterentwurf zur Vorschau. Noch keine interaktive Konfiguration."}</p></section>}
    </dialog>
  </main>;
}
