import { Instagram } from "lucide-react";
import { Button } from "./ui/button";

export function Footer() {

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl bg-gradient-to-r from-[#9933cc] to-[#d742a5] bg-clip-text text-transparent">
              Dopamina Açaí
            </h3>
            <p className="text-muted-foreground">
              🔥| Açaí e Doces <br />
              🛵| Delivery 13:00 às 21:00 Segunda/Domingo <br />
              📦| Entregamos para toda Anápolis-GO <br />
              🤤| Qualidade indiscutível
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 Dopamina Açaí. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
