import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/data/categories";

const WhatsAppButton = () => (
  <a
    href={getWhatsAppLink("Hi, I'm interested in your hardware products.")}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-whatsapp text-whatsapp-foreground rounded-full p-4 shadow-lg hover:scale-110 transition-transform"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={28} />
  </a>
);

export default WhatsAppButton;
