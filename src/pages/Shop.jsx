import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { SHOP_CATEGORIES, SHOP_PRODUCTS } from "../data/shop-products";
import "./Shop.css";

const PAGE_SIZE = 6;
const money = new Intl.NumberFormat("de-CH", { style: "currency", currency: "CHF", maximumFractionDigits: 0 });

function ProductCard({ product, onPreview }) {
  const contents = <>
    <div className="shop-card-portrait">
      <img src={product.portrait || product.image} alt="" decoding="async" />
    </div>
    <div className="shop-card-copy">
      <p className="shop-card-type">{product.type}</p>
      <h2>{product.name}</h2>
      <p className="shop-card-description">{product.description}</p>
      <div className="shop-card-offer">
        {product.builder ? <p className="shop-card-price"><span>Beispielpreis ab</span>{money.format(product.examplePrice)}</p> : <p className="shop-card-inquiry">Charaktervorschau</p>}
        <span className="shop-card-action">{product.builder ? "Kennenlernen & konfigurieren" : "Vorschau ansehen"}</span>
      </div>
    </div>
  </>;
  return product.builder ? <a className="shop-card shop-card--dragon" href={product.href} aria-label="Fino, kleiner Drache – im 3D-Builder kennenlernen und konfigurieren">{contents}</a>
    : <button className="shop-card" type="button" onClick={() => onPreview(product)} aria-label={`${product.name} – Charaktervorschau ansehen`}>{contents}</button>;
}

export default function Shop() {
  const pageName = useLocation().pathname.replace(/\/$/, "") === "/characters" ? "Characters" : "Webshop";
  const [category, setCategory] = useState("Alle Figuren");
  const [page, setPage] = useState(0);
  const [preview, setPreview] = useState(null);
  const dialogRef = useRef(null);
  const products = SHOP_PRODUCTS.filter(product => category === "Alle Figuren" || product.category === category);
  const pageCount = Math.ceil(products.length / PAGE_SIZE);
  const visibleProducts = products.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (preview && !dialog.open) dialog.showModal();
    else if (!preview && dialog.open) dialog.close();
  }, [preview]);

  useEffect(() => {
    const previousTitle = document.title, previousLanguage = document.documentElement.lang;
    document.title = `${pageName} · Swiss Animatronic Works`;
    document.documentElement.lang = "de-CH";
    window.scrollTo(0, 0);
    return () => { document.title = previousTitle; document.documentElement.lang = previousLanguage; };
  }, [pageName]);

  return <main className="shop-page" id="webshop">
    <header className="shop-intro">
      <div><p className="shop-eyebrow">Swiss Animatronic Works · {pageName}</p><h1>Wer darf bei dir <em>lebendig werden?</em></h1></div>
      <p className="shop-intro-copy">Lerne Fino im 3D-Builder kennen und gestalte seine Möglichkeiten. Entdecke die weiteren Charaktere als Bildvorschau.</p>
    </header>

    <div className="shop-toolbar">
      <div className="shop-filters" role="group" aria-label="Figuren nach Kategorie filtern">
        {SHOP_CATEGORIES.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => { setCategory(item); setPage(0); }}>{item}</button>)}
      </div>
      <p className="shop-result-count" role="status">{products.length} {products.length === 1 ? "Figur" : "Figuren"}</p>
    </div>

    <section className={`shop-grid${visibleProducts.length <= 3 ? " shop-grid--single-row" : ""}`} aria-label="Figuren im Webshop">
      {visibleProducts.map(product => <ProductCard key={product.id} product={product} onPreview={setPreview} />)}
    </section>

    <footer className="shop-footer">
      <p>Beispielpreise in CHF · unverbindlich · noch keine Bestellung oder Zahlung</p>
      <div className="shop-pagination" role="group" aria-label="Weitere Figuren anzeigen">
        <button type="button" disabled={page === 0} onClick={() => setPage(value => value - 1)}>Zurück</button>
        <span role="status">Seite {page + 1} von {pageCount}</span>
        <button type="button" disabled={page + 1 >= pageCount} onClick={() => setPage(value => value + 1)}>Weitere Figuren</button>
      </div>
    </footer>

    <dialog className="shop-preview-dialog" ref={dialogRef} aria-labelledby="character-preview-title" onCancel={() => setPreview(null)} onClose={() => setPreview(null)} onClick={event => { if (event.target === event.currentTarget) setPreview(null); }}>
      {preview && <section className="shop-preview-content">
        <header><div><p className="shop-eyebrow">Charaktervorschau</p><h2 id="character-preview-title">{preview.name}</h2></div>
          <button type="button" className="shop-preview-close" aria-label="Charaktervorschau schliessen" onClick={() => setPreview(null)}>×</button></header>
        <div className="shop-preview-image"><img src={preview.previewImage || preview.image} alt={preview.previewImage ? `Freigestellte Puppenansicht von ${preview.name}` : `Designboard von ${preview.name} mit verschiedenen Ansichten und Ausdrücken`} /></div>
        <p className="shop-preview-note">Charakterentwurf zur Vorschau. Noch keine interaktive Konfiguration.</p>
      </section>}
    </dialog>
  </main>;
}
