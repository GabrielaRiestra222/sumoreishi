// Catálogo canónico del backend — fuente de verdad para precios y validación.
// El frontend solo envía slugs; los precios nunca vienen del cliente.
import {
  LOTE_FEB,
  effectivePriceEurCents,
  isLoteFebAvailable,
} from "../../src/shared/promo.js";

export interface CatalogProduct {
  slug: string;
  name: string;
  format: string;
  priceEurCents: number;
}

/** Precios normales (sin promoción) */
const BASE_CATALOG: Record<string, CatalogProduct> = {
  "1-unit": {
    slug: "1-unit",
    name: "Sumo Reishi Original",
    format: "1 ud · 60 cápsulas",
    priceEurCents: 3200,
  },
  "3-pack": {
    slug: "3-pack",
    name: "Sumo Reishi — Opción más elegida",
    format: "3 unidades · 180 cápsulas",
    priceEurCents: 8200,
  },
  "10-pack": {
    slug: "10-pack",
    name: "Sumo Reishi Combo Vita",
    format: "10 + 1 unidades",
    priceEurCents: 27200,
  },
};

/** Catálogo con las promociones vigentes en el momento `now` */
export function getCatalog(now: Date = new Date()): Record<string, CatalogProduct> {
  const catalog: Record<string, CatalogProduct> = {};
  for (const [slug, product] of Object.entries(BASE_CATALOG)) {
    catalog[slug] = {
      ...product,
      priceEurCents: effectivePriceEurCents(slug, product.priceEurCents, now),
    };
  }
  if (isLoteFebAvailable(now)) {
    catalog[LOTE_FEB.slug] = {
      slug: LOTE_FEB.slug,
      name: LOTE_FEB.name,
      format: LOTE_FEB.format,
      priceEurCents: LOTE_FEB.priceEurCents,
    };
  }
  return catalog;
}

export const FREE_SHIPPING_THRESHOLD_CENTS = 6500; // 65 €
