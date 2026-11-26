import { useEffect, useState } from "react";
import { useCart, PRODUCTS, LOTE_FEB_PRODUCT } from "./CartContext";
import { BLACK_FRIDAY, isBlackFriday } from "../../shared/promo";

const GOLD = "#c9a84c";
const DISPLAY = '"Manrope","Helvetica Neue",Arial,sans-serif';

// Botes reales que recibe el cliente en cada formato (10+1 = 11)
const BOTTLES: Record<string, number> = { "1-unit": 1, "3-pack": 3, "10-pack": 11 };
const LABELS: Record<string, string> = { "1-unit": "1 bote", "3-pack": "3 botes", "10-pack": "10 + 1 botes" };

const eur = (n: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }) + " €";

function useCountdown(target: string) {
  const [left, setLeft] = useState(() => new Date(target).getTime() - Date.now());
  useEffect(() => {
    const t = setInterval(() => setLeft(new Date(target).getTime() - Date.now()), 1000);
    return () => clearInterval(t);
  }, [target]);
  const s = Math.max(0, Math.floor(left / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

function Countdown() {
  const { d, h, m, s } = useCountdown(BLACK_FRIDAY.endsAt);
  const cells: [number, string][] = [[d, "días"], [h, "horas"], [m, "min"], [s, "seg"]];
  return (
    <div className="flex gap-2 sm:gap-3" aria-label="Tiempo restante de la oferta">
      {cells.map(([v, l]) => (
        <div key={l} className="min-w-[58px] sm:min-w-[68px] border border-white/15 px-2 py-2 text-center">
          <span className="block text-2xl sm:text-3xl font-extrabold tabular-nums" style={{ fontFamily: DISPLAY, color: GOLD }}>
            {String(v).padStart(2, "0")}
          </span>
          <span className="block text-[10px] uppercase tracking-[0.2em] text-white/50">{l}</span>
        </div>
      ))}
    </div>
  );
}

export function PromoBanner() {
  const { addItem } = useCart();
  const bf = isBlackFriday();
  if (!bf && !LOTE_FEB_PRODUCT) return null;

  return (
    <section id="promo" className="w-full bg-[#0b0b0b] text-white scroll-mt-[80px]">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        {bf && (
          <>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
              <div>
                <span className="inline-block text-[11px] font-bold tracking-[0.35em] uppercase px-3 py-1 mb-6 text-black" style={{ backgroundColor: GOLD }}>
                  {BLACK_FRIDAY.label}
                </span>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05]" style={{ fontFamily: DISPLAY }}>
                  Cuanto más llevas,
                  <br />
                  <span style={{ color: GOLD }}>más ahorras.</span>
                </h2>
                <p className="mt-5 text-white/60 text-base">Precios especiales solo hasta el lunes 30 de noviembre.</p>
              </div>
              <Countdown />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {PRODUCTS.map((p) => {
                const featured = p.id === "3-pack";
                const perUnit = p.price / (BOTTLES[p.id] ?? p.packUnits);
                const pct = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
                return (
                  <div
                    key={p.id}
                    className={`relative flex flex-col p-7 md:p-8 ${featured ? "bg-white text-black" : "border border-white/15"}`}
                  >
                    {pct > 0 && (
                      <span className="absolute top-0 right-0 text-xs font-bold px-3 py-1 text-black" style={{ backgroundColor: GOLD }}>
                        −{pct}%
                      </span>
                    )}
                    <span className={`text-xs uppercase tracking-[0.25em] ${featured ? "text-black/50" : "text-white/50"}`}>
                      {LABELS[p.id]}
                    </span>
                    <div className="mt-4 flex items-baseline gap-3">
                      <span className="text-4xl md:text-5xl font-extrabold" style={{ fontFamily: DISPLAY }}>{eur(p.price)}</span>
                      {p.originalPrice && (
                        <span className={`text-lg line-through ${featured ? "text-black/35" : "text-white/35"}`}>{eur(p.originalPrice)}</span>
                      )}
                    </div>
                    <span className="mt-2 text-sm font-semibold" style={{ color: featured ? "#8a6d1f" : GOLD }}>
                      {eur(Math.round(perUnit * 100) / 100)} / bote
                    </span>
                    <button
                      onClick={() => addItem(p)}
                      className={`mt-8 w-full py-4 text-xs font-bold uppercase tracking-[0.25em] transition ${
                        featured ? "bg-black text-white hover:bg-black/80" : "bg-white text-black hover:bg-white/85"
                      }`}
                    >
                      Añadir al carrito
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {LOTE_FEB_PRODUCT && (
          <div className={`${bf ? "mt-6" : ""} border p-7 md:p-8 flex flex-col md:flex-row md:items-center gap-6 md:gap-10`} style={{ borderColor: GOLD }}>
            <div className="flex-1">
              <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: GOLD }}>Oferta lote · unidades limitadas</span>
              <h3 className="mt-3 text-2xl md:text-3xl font-extrabold" style={{ fontFamily: DISPLAY }}>
                3 botes por {eur(LOTE_FEB_PRODUCT.price)}
                <span className="ml-3 text-lg font-normal line-through text-white/35">{eur(LOTE_FEB_PRODUCT.originalPrice!)}</span>
              </h3>
              <p className="mt-2 text-sm text-white/60">
                {eur(Math.round((LOTE_FEB_PRODUCT.price / 3) * 100) / 100)} / bote. Mismo producto, con fecha de consumo preferente <strong className="text-white">febrero 2027</strong>.
              </p>
            </div>
            <button
              onClick={() => addItem(LOTE_FEB_PRODUCT!)}
              className="md:w-64 py-4 text-xs font-bold uppercase tracking-[0.25em] text-black transition hover:opacity-85"
              style={{ backgroundColor: GOLD }}
            >
              Añadir lote
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
