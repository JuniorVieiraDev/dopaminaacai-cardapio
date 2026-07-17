import { Clock } from "lucide-react";
import { useEffect, useState } from "react";

export function StatusBar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const hours = now.getHours();
      setIsOpen(hours >= 13 && hours < 20);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Atualiza a cada minuto

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={` z-40 ${
        isOpen
          ? "bg-gradient-to-r from-green-600/90 to-green-500/90"
          : "bg-gradient-to-r from-red-600/90 to-red-500/90"
      } backdrop-blur-sm border-b border-white/10`}
    >
      <div className="container mx-auto px-4 py-2 flex items-center justify-center gap-2">
        <Clock className="w-4 h-4 text-white" />
        <span className="text-sm font-medium text-white">
          {isOpen ? "🟢 Aberto agora" : "🔴 Fechado"} • Horário de funcionamento: 13h às 20h
        </span>
      </div>
    </div>
  );
}