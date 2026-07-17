import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Product } from "./ProductCard";
import { useCart } from "@/contexts/CartContext";
import { Minus, Plus } from "lucide-react";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EXTRAS = [
  { id: "nutella", label: "Nutella", price: 1.6 },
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

interface SelectedExtras {
  [key: string]: number;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { addItem } = useCart();
  const [size, setSize] = useState<330 | 500 | 700>(500);
  const [selectedExtras, setSelectedExtras] = useState<SelectedExtras>({});

  if (!product) return null;

  const handleAddExtra = (extraId: string) => {
    setSelectedExtras(prev => ({
      ...prev,
      [extraId]: (prev[extraId] || 0) + 1
    }));
  };

  const handleRemoveExtra = (extraId: string) => {
    setSelectedExtras(prev => {
      const currentQuantity = prev[extraId] || 0;
      if (currentQuantity <= 1) {
        const newExtras = { ...prev };
        delete newExtras[extraId];
        return newExtras;
      }
      return {
        ...prev,
        [extraId]: currentQuantity - 1
      };
    });
  };

  const getExtraQuantity = (extraId: string) => {
    return selectedExtras[extraId] || 0;
  };

  const handleConfirm = () => {
    const extrasArray: string[] = [];
    Object.entries(selectedExtras).forEach(([extraId, quantity]) => {
      const extra = EXTRAS.find(e => e.id === extraId);
      if (extra) {
        for (let i = 0; i < quantity; i++) {
          // Salve pelo LABEL para facilitar a busca depois
          extrasArray.push(extra.label);
        }
      }
    });

    addItem({
      name: product.name,
      price: product.prices[size],
      size,
      extras: extrasArray,
      quantity: 1,
      category: product.category,
    });
    setSize(500);
    setSelectedExtras({});
    onClose();
  };

  const totalPrice = product.prices[size] + Object.entries(selectedExtras).reduce((total, [extraId, quantity]) => {
    const extra = EXTRAS.find(e => e.id === extraId);
    return total + (extra?.price || 0) * quantity;
  }, 0);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {product.name}
          </DialogTitle>
        </DialogHeader>

        {/* Área scrollável */}
        <div className="flex-1 overflow-y-auto pr-2 -mr-2">
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold mb-3">
                {product.category === "doces" ? "Escolha a quantidade :" : "Escolha o tamanho :"}
              </h4>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {([330, 500, 700] as const).map((s) => {
                  const label = product.category === "doces"
                    ? { 330: "1 uni.", 500: "2 uni.", 700: "3 uni." }[s]
                    : s;
                  return (
                    <Button
                      key={s}
                      variant={size === s ? "default" : "outline"}
                      onClick={() => setSize(s)}
                      className="transition-smooth"
                    >
                      {product.category !== "doces" && (label + "ml ")}
                      {product.category === "doces" && (label)}
                      R$ {product.prices[s].toFixed(2)}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="space-y-3">
                {product.category === "doces" ? (
                  <></>
                ) : (
                  <div>
                    <h4 className="font-semibold mb-3">Adicionais:</h4>
                    <div className="max-h-64 overflow-y-visible pr-2 -mr-2 ">
                      {EXTRAS.map((extra) => {
                        const quantity = getExtraQuantity(extra.id);
                        return (
                          <div key={extra.id} className="flex items-center justify-between gap-4 mb-4 p-3 border rounded-lg">
                            <div className="flex-1 min-w-0">
                              <Label className="font-medium block ">
                                {extra.label} (+R$ {extra.price.toFixed(2)})
                              </Label>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleRemoveExtra(extra.id)}
                                disabled={quantity === 0}
                                className="h-8 w-8 p-0"
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="min-w-8 text-center font-medium">
                                {quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleAddExtra(extra.id)}
                                className="h-8 w-8 p-0"
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer fixo */}
        <div className="pt-2 border-t border-border mt-4">
          <div className="flex justify-between items-center text-lg font-semibold mb-4">
            <span>Total:</span>
            <span>R$ {totalPrice.toFixed(2)}</span>
          </div>

          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              onClick={onClose}
              className="transition-smooth"
            >
              Cancelar
            </Button>
            <Button
              className="gradient-primary hover:opacity-90"
              onClick={handleConfirm}
            >
              Confirmar e Adicionar
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}