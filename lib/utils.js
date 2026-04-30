// ============================================================================
//  VIORELS MOTORS V2 — lib/utils.js
//  Funciones utilitarias compartidas por todos los componentes.
// ============================================================================

/**
 * cn — combina nombres de clase condicionalmente.
 * Filtra valores falsy y junta los restantes con espacio.
 *
 * @param  {...(string|boolean|null|undefined)} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/**
 * formatPriceRange — formatea un rango de precios { min, max } a un string legible.
 * Ej: { min: 800, max: 8500 } → "Bs. 800 – 8.500"
 *
 * @param {{ min: number, max: number }} range
 * @returns {string}
 */
export function formatPriceRange(range) {
  if (!range) return '';
  const fmt = (n) => n.toLocaleString('es-BO');
  return `Bs. ${fmt(range.min)} – ${fmt(range.max)}`;
}

/**
 * formatPrice — formatea un precio individual.
 *
 * @param {number} price
 * @returns {string}
 */
export function formatPrice(price) {
  return `Bs. ${price.toLocaleString('es-BO')}`;
}

/**
 * clamp — limita un valor entre un mínimo y un máximo.
 *
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}