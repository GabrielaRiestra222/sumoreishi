// Promociones activas. Fuente única para frontend (src/) y backend (api/).
// Cambia aquí precios o fechas; el checkout siempre cobra lo que diga este archivo.

/** Fin de la campaña "Black Friday" (solo cambia la etiqueta del banner) */
export const BLACK_FRIDAY_ENDS_AT = "2026-12-01T00:00:00+01:00";

/** Precio normal por bote, para calcular el "antes" */
export const REGULAR_UNIT_EUR = 32;

/**
 * Oferta de Naoko sobre el lote con consumo preferente finales de febrero 2027.
 * Tramos a partir de 3 unidades.
 */
export const LOTE_FEB = {
  label: "consumo preferente finales de febrero 2027",
  // Disponible hasta el 31/01/2027 inclusive (o hasta agotar existencias)
  endsAt: "2027-02-01T00:00:00+01:00",
  tiers: [
    { slug: "lote-feb-3", units: 3, priceEurCents: 8058 },
    { slug: "lote-feb-11", units: 11, priceEurCents: 26000 },
    { slug: "lote-feb-25", units: 25, priceEurCents: 53750 },
    { slug: "lote-feb-50", units: 50, priceEurCents: 92500 },
    { slug: "lote-feb-100", units: 100, priceEurCents: 150000 },
  ],
};

export function isBlackFriday(now: Date = new Date()): boolean {
  return now.getTime() < new Date(BLACK_FRIDAY_ENDS_AT).getTime();
}

export function isLoteFebAvailable(now: Date = new Date()): boolean {
  return now.getTime() < new Date(LOTE_FEB.endsAt).getTime();
}

/** Precios de los formatos normales: sin promoción por ahora */
export function effectivePriceEurCents(_slug: string, regularEurCents: number): number {
  return regularEurCents;
}

/** Envío gratis cuando el pedido suma al menos estas unidades (botes) */
export const FREE_SHIPPING_MIN_UNITS = 11;
