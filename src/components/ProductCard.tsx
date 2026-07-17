import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  prices: {
    330: number;
    500: number;
    700: number;
  };
  category: "acai" | "doces";
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="overflow-hidden shadow-card hover-scale hover-glow animate-slide-up">
      <div className="aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      
      <CardHeader>
        <h3 className="font-display text-xl">{product.name}</h3>
        <p className="text-sm text-muted-foreground whitespace-pre-line">{product.description}</p>
      </CardHeader>

      <CardContent>
        <div className="flex gap-2 text-sm">
          {product.category === "doces" ? (
            <>
              <span className="text-muted-foreground">1 uni: R$ {product.prices[330].toFixed(2)}</span>
              <span className="text-muted-foreground">2 uni: R$ {product.prices[500].toFixed(2)}</span>
              <span className="text-muted-foreground">3 uni: R$ {product.prices[700].toFixed(2)}</span>
            </>
          ) : (
            <>
              <span className="text-muted-foreground">330ml: R$ {product.prices[330].toFixed(2)}</span>
              <span className="text-muted-foreground">500ml: R$ {product.prices[500].toFixed(2)}</span>
              <span className="text-muted-foreground">700ml: R$ {product.prices[700].toFixed(2)}</span>
            </>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          className="w-full gradient-primary hover:opacity-90"
          onClick={() => onAddToCart(product)}
        >
          Adicionar ao Carrinho
        </Button>
      </CardFooter>
    </Card>
  );
}
