import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ArrowLeft } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// 🔧 Função para calcular o preço dos adicionais (agora busca pelo label)
function calculateExtrasPrice(extras: string[]): number {
  const EXTRAS = [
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

  return extras.reduce((total, extraLabel) => {
    const extra = EXTRAS.find(e => e.label === extraLabel);
    return total + (extra?.price || 0);
  }, 0);
}

export default function Cart() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [observations, setObservations] = useState("");

  // 🔧 Função para calcular o total com juros
  const calculateTotalWithTax = () => {
    const subtotal = getTotalPrice();
    if (paymentMethod === "cartao") {
      return subtotal * 1.04; // Adiciona 4% de juros
    }
    return subtotal;
  };

  // 🔧 Função para calcular o valor dos juros
  const calculateTaxAmount = () => {
    if (paymentMethod === "cartao") {
      return getTotalPrice() * 0.04;
    }
    return 0;
  };

  // 🔧 Função para agrupar adicionais repetidos
  function formatExtras(extras: string[]) {
    const counts: Record<string, number> = {};
    extras.forEach(extra => {
      counts[extra] = (counts[extra] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => `${name}${count > 1 ? ` - ${count}` : ""}`)
      .join(", ");
  }

  const handleSendWhatsApp = () => {
    if (!address || !paymentMethod) {
      alert("Por favor, preencha o endereço e a forma de pagamento");
      return;
    }

    const whatsappNumber = "5562996889652";
    const now = new Date();
    const dataFormatada = now.toLocaleDateString("pt-BR");
    const horaFormatada = now.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    let message = " *** NOVO PEDIDO - DOPAMINA AÇAÍ ***\n\n";
    message += `${dataFormatada} ${horaFormatada}\n\n`;
    message += " *Itens do Pedido*\n";

    items.forEach((item, index) => {
      const sizeLabel = item.category === "doces"
        ? { 330: "1 unidade", 500: "2 unidades", 700: "3 unidades" }[item.size]
        : `Tamanho ${item.size}ml`;

      const extrasPrice = calculateExtrasPrice(item.extras);
      const itemTotal = (item.price + extrasPrice) * item.quantity;

      message += `\n${index + 1}. ${item.name} - ${sizeLabel}\n`;
      message += `Quantidade: ${item.quantity}\n`;
      message += `Preço unitário: R$ ${(item.price + extrasPrice).toFixed(2)}\n`;
      message += `Subtotal: R$ ${itemTotal.toFixed(2)}\n`;

      if (item.extras.length > 0) {
        message += `Adicionais: ${formatExtras(item.extras)}\n`;
      }
    });

    const subtotal = getTotalPrice();
    const taxAmount = calculateTaxAmount();
    const totalWithTax = calculateTotalWithTax();

    message += `\n *Resumo do Pedido*\n\n`;
    message += `*Subtotal: R$ ${subtotal.toFixed(2)}*\n`;
    
    // Adiciona linha dos juros apenas se houver
    if (paymentMethod === "cartao") {
      message += `*Taxa (4%): R$ ${taxAmount.toFixed(2)}*\n`;
    }
    
    message += `*Total: R$ ${totalWithTax.toFixed(2)}*\n\n`;
    message += " *Endereço de Entrega:*\n";
    message += `${address}\n\n`;
    message += " *Forma de Pagamento:*\n";
    message += `${paymentMethod}${paymentMethod === "cartao" ? " (com 4% de taxa)" : ""}\n`;

    if (observations) {
      message += `\n *Observações:*\n${observations}\n`;
    }

    message += `\n Assim que recebermos, estaremos atendendo você!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-20 pb-12">
        <div className="container mx-auto px-4">
          <div className="text-center py-20">
            <h2 className="font-display text-3xl mb-4">Carrinho Vazio</h2>
            <p className="text-muted-foreground mb-8">
              Adicione itens deliciosos ao seu carrinho!
            </p>
            <Link to="/">
              <Button size="lg" className="gradient-primary hover:opacity-90">
                Ver Cardápio
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  const subtotal = getTotalPrice();
  const taxAmount = calculateTaxAmount();
  const totalWithTax = calculateTotalWithTax();
  
  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="container mx-auto px-4">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="w-4 h-4" />
          Voltar ao cardápio
        </Link>

        <h1 className="font-display text-4xl mb-8">Meu Carrinho</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const extrasPrice = calculateExtrasPrice(item.extras);
              const itemTotal = (item.price + extrasPrice) * item.quantity;

              return (
                <Card key={item.id} className="shadow-card">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-display text-xl mb-1">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {item.category === "doces"
                            ? `Quantidade: ${{ 330: "1 unidade", 500: "2 unidades", 700: "3 unidades" }[item.size]} | R$ ${item.price.toFixed(2)}`
                            : `Tamanho: ${item.size}ml | R$ ${item.price.toFixed(2)}`
                          }
                        </p>
                        {item.extras.length > 0 && (
                          <p className="text-sm text-muted-foreground">
                            Adicionais: {formatExtras(item.extras)} (+R$ {extrasPrice.toFixed(2)})
                          </p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-12 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <span className="font-semibold text-lg">
                        R$ {itemTotal.toFixed(2)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="lg:col-span-1">
            <Card className="shadow-card sticky top-24">
              <CardHeader>
                <CardTitle className="font-display">Finalizar Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="address">Endereço de Entrega</Label>
                  <Textarea
                    id="address"
                    placeholder="Rua, número, complemento..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mt-1"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="payment">Forma de Pagamento</Label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger id="payment" className="mt-1">
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pix">PIX</SelectItem>
                      <SelectItem value="dinheiro">Dinheiro</SelectItem>
                      <SelectItem value="cartao">Cartão de Crédito</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="observations">Observações (opcional)</Label>
                  <Textarea
                    id="observations"
                    placeholder="Algo que devemos saber? onde deseja seus adicionais?"
                    value={observations}
                    onChange={(e) => setObservations(e.target.value)}
                    className="mt-1"
                    rows={2}
                  />
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>R$ {subtotal.toFixed(2)}</span>
                    </div>
                    
                    {/* Mostra os juros apenas se pagamento for cartão */}
                    {paymentMethod === "cartao" && (
                      <div className="flex justify-between text-amber-600">
                        <span>Taxa (4%):</span>
                        <span>R$ {taxAmount.toFixed(2)}</span>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center pt-2 border-t border-border">
                      <span className="text-lg font-semibold">Total:</span>
                      <span className="text-2xl font-bold">
                        R$ {totalWithTax.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <Button
                    className="w-full gradient-primary hover:opacity-90 h-12 text-base font-semibold"
                    onClick={handleSendWhatsApp}
                    size="lg"
                  >
                    Enviar pelo WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}