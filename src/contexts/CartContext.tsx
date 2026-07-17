import { createContext, useContext, useState, ReactNode } from "react";
import { toast } from "sonner";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: 330 | 500 | 700;
  extras: string[];
  quantity: number;
  category: "acai" | "doces";
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Mova a EXTRAS para cá ou importe de um arquivo comum
const EXTRAS = [
  { id: "nutella", label: "Nutella", price: 2 },
  { id: "bis", label: "Bis", price: 1 },
  { id: "leite-condensado", label: "Leite Condensado", price: 1 },
  { id: "creme-avela", label: "Creme de Avelã", price: 1 },
  { id: "leite-po", label: "Leite em pó", price: 1 },
  { id: "leite-po-ninho", label: "Leite em Pó Ninho", price: 1.4 },
  { id: "creme-ninho", label: "Creme de Ninho", price: 1.6 },
  { id: "aveia", label: "Aveia", price: .5 },
  { id: "pacoca", label: "Paçoca", price: 1 },
  { id: "confete", label: "Confete", price: 1 },
  { id: "banana", label: "Banana", price: 1 },
  { id: "kitkat", label: "Kitkat", price: 4 },
  { id: "brownie", label: "Brownie", price: 3.5 },
  { id: "granola", label: "Granola", price: .5 },
];

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: Omit<CartItem, "id">) => {
    const id = `${Date.now()}-${Math.random()}`;
    setItems((prev) => [...prev, { ...item, id }]);
    toast.success("Item adicionado ao carrinho!");
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.success("Item removido do carrinho");
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => {
      // Calcula o preço real dos extras baseado nos labels
      const extrasPrice = item.extras.reduce((extrasTotal, extraLabel) => {
        const extra = EXTRAS.find(e => e.label === extraLabel);
        return extrasTotal + (extra?.price || 0);
      }, 0);
      
      return total + (item.price + extrasPrice) * item.quantity;
    }, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}