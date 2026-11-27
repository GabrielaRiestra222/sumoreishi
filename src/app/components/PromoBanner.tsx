import { useCart, LOTE_FEB_PRODUCTS } from "./CartContext";
import { isBlackFriday } from "../../shared/promo";

const GOLD = "#c9a84c";
const DISPLAY = '"Manrope","Helvetica Neue",Arial,sans-serif';

const eur = (n: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }) + " €";

export function PromoBanner() {
  const { addItem } = useCart();
  if (LOTE_FEB_PRODUCTS.length === 0) return null;
  const bf = isBlackFriday();
  const best = LOTE_FEB_PRODUCTS[LOTE_FEB_PRODUCTS.length - 1];
  const maxPct = Math.round((1 - best.price / best.originalPrice!) * 100);

  return (
    <section id="promo" className="w-full bg-[#0b0b0b] text-white scroll-mt-[100px]">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="max-w-3xl mb-10">
          <span className="inline-block text-[11px] font-bold tracking-[0.35em] uppercase px-3 py-1 mb-6 text-black" style={{ backgroundColor: GOLD }}>
            {bf ? "Black Friday" : "Oferta lote"} · hasta −{maxPct}%
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05]" style={{ fontFamily: DISPLAY }}>
            Cuanto más llevas,
            <br />
            <span style={{ color: GOLD }}>más ahorras.</span>
          </h2>
          <p className="mt-6 text-white/70 text-base md:text-lg leading-relaxed">
            Oferta especial a partir de 3 botes, de <strong className="text-white">15 € a 26,86 € por bote</strong>.
            Júntate con amigos o familia y aprovechad juntos el tramo más ventajoso.
          </p>
        </div>

        {/* Aviso de fecha, bien visible */}
        <div className="mb-10 flex items-start gap-3 border-l-4 pl-4 py-2" style={{ borderColor: GOLD }}>
          <p className="text-sm md:text-base text-white/85">
            <strong className="text-white">Importante:</strong> los botes de esta oferta tienen fecha de consumo preferente
            {" "}<strong style={{ color: GOLD }}>finales de febrero de 2027</strong>. Mismo Rokkaku Reishi japonés, en perfecto estado.
            Unidades limitadas.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {LOTE_FEB_PRODUCTS.map((p) => {
            const perUnit = p.price / p.packUnits;
            const pct = Math.round((1 - p.price / p.originalPrice!) * 100);
            const featured = p.packUnits === 11;
            return (
              <div
                key={p.id}
                className={`relative flex flex-col p-5 md:p-6 ${featured ? "bg-white text-black" : "border border-white/15"} ${p.packUnits === 100 ? "col-span-2 md:col-span-1" : ""}`}
              >
                <span className="absolute top-0 right-0 text-[11px] font-bold px-2 py-1 text-black" style={{ backgroundColor: GOLD }}>
                  −{pct}%
                </span>
                <span className={`text-[11px] uppercase tracking-[0.2em] ${featured ? "text-black/50" : "text-white/50"}`}>
                  {p.packUnits} botes
                </span>
                <span className="mt-3 text-3xl md:text-[2rem] font-extrabold leading-none" style={{ fontFamily: DISPLAY }}>
                  {eur(perUnit)}
                </span>
                <span className={`text-xs mt-1 ${featured ? "text-black/50" : "text-white/50"}`}>por bote</span>
                <span className="mt-4 text-sm font-semibold" style={{ color: featured ? "#8a6d1f" : GOLD }}>
                  Total {eur(p.price)}
                </span>
                <span className={`text-xs line-through ${featured ? "text-black/35" : "text-white/35"}`}>{eur(p.originalPrice!)}</span>
                <button
                  onClick={() => addItem(p)}
                  className={`mt-5 w-full py-3 text-[11px] font-bold uppercase tracking-[0.2em] transition ${
                    featured ? "bg-black text-white hover:bg-black/80" : "bg-white text-black hover:bg-white/85"
                  }`}
                >
                  Añadir
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-white/45">
          Precios con IVA. Envío gratis a partir de 11 botes. Oferta válida hasta agotar existencias.
        </p>
      </div>
    </section>
  );
}
