// Illustrative amounts approved for the concept, not sales prices.
export const BASE_ITEMS = Object.freeze([
  { id: 'head-form', label: 'Vollständige Figur und Oberfläche', amount: 390 },
  { id: 'face-motion', label: 'Augen-, Kopf- und Kieferbewegung', amount: 240 },
  { id: 'control-assembly', label: 'Steuerung und Montage', amount: 160 },
]);
export const MODULES = Object.freeze({
  torso: { label: 'Beweglicher Oberkörper und Arme', amount: 1290, needs: null, motion: 'Winken' },
  legs: { label: 'Bewegliche Beine', amount: 1590, needs: 'torso', motion: 'Beine' },
  platform: { label: 'Fahrplattform', amount: 690, needs: null, motion: 'Freude' },
});
export function normalizeSelection(input = {}) {
  const torso = input.torso === true;
  return { torso, legs: torso && input.legs === true, platform: input.platform === true };
}
export function calculatePrice(input = {}) {
  const selection = normalizeSelection(input);
  const items = BASE_ITEMS.map(item => ({ ...item }));
  for (const [id, module] of Object.entries(MODULES)) if (selection[id]) items.push({ id, label: module.label, amount: module.amount });
  return { selection, items, total: items.reduce((sum, item) => sum + item.amount, 0), example: true };
}
export function selectedMotion(input = {}) {
  const s = normalizeSelection(input);
  if (s.platform) return 'Freude';
  if (s.legs) return 'Beine';
  if (s.torso) return 'Winken';
  return 'Entdecken';
}
export const money = amount => new Intl.NumberFormat('de-CH', { style: 'currency', currency: 'CHF', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
