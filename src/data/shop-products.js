import lederjacke from "../assets/shop/lederjacke.png";
import zweti from "../assets/shop/zweti.png";
import fitnessguru from "../assets/shop/fitnessguru.png";
import panamahut from "../assets/shop/panamahut.png";
import samira from "../assets/shop/samira.png";
import professor from "../assets/shop/professor-goldhirsch.png";
import schreibtafel from "../assets/shop/schreibtafel.png";
import blonde from "../assets/shop/blonde-charakterfigur.png";
import lederjackeCutout from "../assets/shop/lederjacke-cutout.png";
import zwetiCutout from "../assets/shop/zweti-cutout.png";
import fitnessguruCutout from "../assets/shop/fitnessguru-cutout.png";
import panamahutCutout from "../assets/shop/panamahut-cutout.png";
import samiraCutout from "../assets/shop/samira-cutout.png";
import professorCutout from "../assets/shop/professor-goldhirsch-cutout.png";
import schreibtafelCutout from "../assets/shop/schreibtafel-cutout.png";
import blondeCutout from "../assets/shop/blonde-charakterfigur-cutout.png";
import engel from "../assets/shop/engel-board.png";
import engelCutout from "../assets/shop/engel-cutout.png";
import fuchs from "../assets/shop/ts-fuchs-board.jpg";
import fuchsCutout from "../assets/shop/ts-fuchs-cutout.png";

export const SHOP_CATEGORIES = ["Alle Figuren", "Fantasie", "Menschen", "Puppen", "Maskottchen", "Engel"];

// Transparent portraits are separate assets. The original designboards stay unchanged.
// Descriptive labels stand in for character names the user has not provided.
export const SHOP_PRODUCTS = [
  { id: "fino", name: "Fino", category: "Fantasie", type: "Kleiner Drache",
    description: "Verspielt und voller Neugier.", image: "/builder/drache/assets/drache-detail.jpg",
    href: "/builder/drache/index.html", builder: true, examplePrice: 790 },
  { id: "ts-fuchs", name: "Fokus", category: "Maskottchen", type: "Der TS-Fuchs",
    description: "Neugierig, schlau und voller Tatendrang.", image: fuchs },
  { id: "zweti", name: "Zweti", category: "Fantasie", type: "Kleiner Waldcharakter",
    description: "Neugierig, mutig und naturverbunden.", image: zweti },
  { id: "samira", name: "Samira", category: "Puppen", type: "Madame Lumière",
    description: "Ein Charakter voller Wärme.", image: samira },
  { id: "professor", name: "Aron Goldhirsch", category: "Menschen", type: "Professor Dr.",
    description: "Erfinder mit eigenem Kopf.", image: professor },
  { id: "fitnessguru", name: "Fitness-Guru", category: "Menschen", type: "Mentor mit 80 Jahren",
    description: "Bewegung ist Leben.", image: fitnessguru },
  { id: "lederjacke", name: "Lederjacke", category: "Menschen", type: "Charakterentwurf",
    description: "Viele Facetten, ein Charakter.", image: lederjacke },
  { id: "panamahut", name: "Panamahut", category: "Menschen", type: "Charakterentwurf",
    description: "Ein Auftritt mit Stil.", image: panamahut },
  { id: "schreibtafel", name: "Schreibtafel", category: "Menschen", type: "Charakterentwurf",
    description: "Ein Geschichtenerzähler.", image: schreibtafel },
  { id: "blonde", name: "Blonde Charakterfigur", category: "Menschen", type: "Charakterentwurf",
    description: "Ein Charakter mit vielen Facetten.", image: blonde },
  { id: "engel", name: "Engel", category: "Engel", type: "Barocker Charakter",
    description: "Goldene Flügel und ein besonderer Blick.", image: engel },
];

const portraits = {
  lederjacke: lederjackeCutout, zweti: zwetiCutout, fitnessguru: fitnessguruCutout,
  panamahut: panamahutCutout, samira: samiraCutout, professor: professorCutout,
  schreibtafel: schreibtafelCutout, blonde: blondeCutout, engel: engelCutout, "ts-fuchs": fuchsCutout,
};
for (const product of SHOP_PRODUCTS) {
  product.portrait = portraits[product.id];
  if (product.id === "panamahut") product.previewImage = panamahutCutout;
}
