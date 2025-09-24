import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppButton = () => {
  const openWhatsApp = () => {
    window.open('https://w.app/lucasbovo', '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-pulse-glow">
      <Button
        onClick={openWhatsApp}
        className="h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Abrir WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
      
      {/* Tooltip */}
      <div className="absolute bottom-16 right-0 bg-card border border-border rounded-lg p-3 shadow-lg opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap">
        <p className="text-sm text-foreground font-medium">Agendar Consultoria</p>
        <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border"></div>
      </div>
    </div>
  );
};

export default WhatsAppButton;