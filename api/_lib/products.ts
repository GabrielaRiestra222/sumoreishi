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
  units: number;
}

/** Precios normales (sin promoción) */
const BASE_CATALOG: Record<string, CatalogProduct> = {
  "1-unit": {
    slug: "1-unit",
    name: "Sumo Reishi Original",
    format: "1 ud · 60 cápsulas",
    priceEurCents: 3200,
    units: 1,
  },
  "3-pack": {
    slug: "3-pack",
    name: "Sumo Reishi — Opción más elegida",
    format: "3 unidades · 180 cápsulas",
    priceEurCents: 8200,
    units: 3,
  },
  "10-pack": {
    slug: "10-pack",
    name: "Sumo Reishi Combo Vita",
    format: "10 + 1 unidades",
    priceEurCents: 27200,
    units: 11,
  },
};

/** Catálogo con las promociones vigentes en el momento `now` */
export function getCatalog(now: Date = new Date()): Record<string, CatalogProduct> {
  const catalog: Record<string, CatalogProduct> = {};
  for (const [slug, product] of Object.entries(BASE_CATALOG)) {
    catalog[slug] = {
      ...product,
      priceEurCents: effectivePriceEurCents(slug, product.priceEurCents),
    };
  }
  if (isLoteFebAvailable(now)) {
    for (const tier of LOTE_FEB.tiers) {
      catalog[tier.slug] = {
        slug: tier.slug,
        name: `Sumo Reishi — Lote ${tier.units} uds (consumo preferente 02/2027)`,
        format: `${tier.units} unidades · ${LOTE_FEB.label}`,
        priceEurCents: tier.priceEurCents,
        units: tier.units,
      };
    }
  }
  return catalog;
}

export const FREE_SHIPPING_THRESHOLD_CENTS = 6500; // 65 €
