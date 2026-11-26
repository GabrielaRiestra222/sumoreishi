// Promociones activas. Fuente única para frontend (src/) y backend (api/).
// Cambia aquí precios o fechas; el checkout siempre cobra lo que diga este archivo.

export const BLACK_FRIDAY = {
  // Activo hasta el lunes 30/11 a las 23:59 (hora de Madrid)
  endsAt: "2026-12-01T00:00:00+01:00",
  label: "Black Friday",
  /** Precio promocional por formato, en céntimos */
  pricesEurCents: {
    "1-unit": 2900, // 32 € → 29 €
    "3-pack": 7500, // 82 € → 75 € (25 €/ud)
    "10-pack": 24200, // 272 € → 242 € (22 €/ud, 11 botes)
  } as Record<string, number>,
};

export const LOTE_FEB = {
  slug: "lote-feb-3",
  name: "Sumo Reishi — Lote consumo preferente 02/2027",
  format: "3 unidades · consumo preferente feb. 2027",
  units: 3,
  priceEurCents: 5900, // 19,67 €/ud
  regularEurCents: 9600, // 3 × 32 €
  // Disponible hasta el 31/01/2027 inclusive
  endsAt: "2027-02-01T00:00:00+01:00",
};

export function isBlackFriday(now: Date = new Date()): boolean {
  return now.getTime() < new Date(BLACK_FRIDAY.endsAt).getTime();
}

export function isLoteFebAvailable(now: Date = new Date()): boolean {
  return now.getTime() < new Date(LOTE_FEB.endsAt).getTime();
}

/** Precio efectivo de un formato a partir de su precio normal */
export function effectivePriceEurCents(slug: string, regularEurCents: number, now: Date = new Date()): number {
  if (isBlackFriday(now) && BLACK_FRIDAY.pricesEurCents[slug] != null) {
    return BLACK_FRIDAY.pricesEurCents[slug];
  }
  return regularEurCents;
}
