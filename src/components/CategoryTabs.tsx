import { Button } from "./ui/button";

interface CategoryTabsProps {
  activeCategory: "acai" | "doces";
  onCategoryChange: (category: "acai" | "doces") => void;
}

export function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-4 justify-center mb-12">
      <Button
        variant={activeCategory === "acai" ? "default" : "outline"}
        size="lg"
        onClick={() => onCategoryChange("acai")}
        className="hover-scale"
      >
        🍇 Açaí
      </Button>
      <Button
        variant={activeCategory === "doces" ? "default" : "outline"}
        size="lg"
        onClick={() => onCategoryChange("doces")}
        className="hover-scale"
      >
        🍫 Doces
      </Button>
    </div>
  );
}
