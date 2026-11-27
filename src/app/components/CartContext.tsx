import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import img1 from "../../assets/product-pack-1.jpg";
import img3 from "../../assets/product-pack-3.jpg";
import img10 from "../../assets/product-pack-10.jpg";
import { LOTE_FEB, REGULAR_UNIT_EUR, effectivePriceEurCents, isLoteFebAvailable } from "../../shared/promo";

export interface Product {
  id: string;
  name: string;
  format: string;
  price: number;
  originalPrice?: number;
  packUnits: number;
  quantity: number;
  badge?: string;
  image?: string;
}

const REGULAR_PRODUCTS: Omit<Product, "quantity">[] = [
  {
    id: "1-unit",
    name: "Sumo Reishi Original",
    format: "1 ud · 60 cápsulas",
    price: 32,
    packUnits: 1,
    badge: undefined,
    image: img1,
  },
  {
    id: "3-pack",
    name: "Nuestra opción más elegida",
    format: "3 unidades · 180 cápsulas",
    price: 82,
    originalPrice: 96,
    packUnits: 3,
    badge: "Más elegido",
    image: img3,
  },
  {
    id: "10-pack",
    name: "Combo Vita",
    format: "10 + 1 unidades",
    price: 272,
    originalPrice: 352,
    packUnits: 10,
    badge: "Mejor precio",
    image: img10,
  },
];

/** Formatos con el precio vigente (incluye Black Friday si está activo) */
export const PRODUCTS: Omit<Product, "quantity">[] = REGULAR_PRODUCTS.map((p) => {
  const promo = effectivePriceEurCents(p.id, p.price * 100) / 100;
  if (promo === p.price) return p;
  return { ...p, price: promo, originalPrice: p.originalPrice ?? p.price };
});

/** Oferta del lote con consumo preferente feb. 2027 (fuera de los packs) */
export const LOTE_FEB_PRODUCTS: Omit<Product, "quantity">[] = isLoteFebAvailable()
  ? LOTE_FEB.tiers.map((t) => ({
      id: t.slug,
      name: `Lote ${t.units} uds · consumo pref. 02/2027`,
      format: `${t.units} unidades · ${LOTE_FEB.label}`,
      price: t.priceEurCents / 100,
      originalPrice: t.units * REGULAR_UNIT_EUR,
      packUnits: t.units,
      badge: "Oferta lote",
      image: t.units >= 11 ? img10 : img3,
    }))
  : [];

interface CartContextType {
  items: Product[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Omit<Product, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  total: number;
  count: number;
}

const CartContext = createContext<CartContextType | null>(null);

const productById = new Map(
  [...PRODUCTS, ...LOTE_FEB_PRODUCTS].map(product => [product.id, product])
);
const isPackItem = (item: { id: string }) => PRODUCTS.some(p => p.id === item.id);

function normalizeCartByUnits(allItems: Product[]): Product[] {
  const extras = allItems.filter(item => !isPackItem(item));
  const items = allItems.filter(isPackItem);
  const totalUnits = items.reduce((acc, item) => acc + item.packUnits * item.quantity, 0);
  if (totalUnits <= 0) return extras;

  const nextItems: Product[] = [];
  let remaining = totalUnits;

  for (const product of [...PRODUCTS].sort((a, b) => b.packUnits - a.packUnits)) {
    const quantity = Math.floor(remaining / product.packUnits);
    if (quantity > 0) {
      nextItems.push({ ...product, quantity });
      remaining -= quantity * product.packUnits;
    }
  }

  return [...nextItems.sort((a, b) => a.packUnits - b.packUnits), ...extras];
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((product: Omit<Product, "quantity">) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return normalizeCartByUnits(prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return normalizeCartByUnits([...prev, { ...product, quantity: 1 }]);
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    const product = productById.get(id);
    if (!product) return;

    if (qty <= 0) {
      setItems(prev => normalizeCartByUnits(prev.filter(i => i.id !== id)));
    } else {
      setItems(prev => normalizeCartByUnits(prev.map(i => i.id === id ? { ...i, quantity: qty } : i)));
    }
  }, []);

  const total = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const count = items.reduce((acc, i) => acc + i.quantity * i.packUnits, 0);

  return (
    <CartContext.Provider value={{ items, isOpen, openCart, closeCart, addItem, removeItem, updateQty, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
