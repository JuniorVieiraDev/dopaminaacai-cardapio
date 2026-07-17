import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "./ui/button";

export function Navbar() {
  const { items } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <h1 className="font-display text-2xl bg-gradient-to-r from-[#9933cc] to-[#d742a5] bg-clip-text text-transparent">
            Dopamina Açaí
          </h1>
        </Link>

        <Link to="/carrinho">
          <Button variant="outline" size="sm" className="relative hover-glow">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Carrinho
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {items.length}
              </span>
            )}
          </Button>
        </Link>
      </div>
    </nav>
  );
}
