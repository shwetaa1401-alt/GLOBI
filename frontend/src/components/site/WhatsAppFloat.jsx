import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "447309721673"; // +44 7309 721 673
const PREFILL = "Hi GlobiSync, I'd like to know more about your services.";

export const WhatsAppFloat = () => {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREFILL)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GlobiSync on WhatsApp"
      data-testid="whatsapp-float"
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[55] inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1EBE5A] text-white shadow-2xl shadow-[#25D366]/40 px-5 py-4 rounded-full transition-transform hover:scale-105 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping" />
      <MessageCircle className="h-5 w-5 relative" />
      <span className="relative text-sm font-semibold tracking-wide hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
};

export default WhatsAppFloat;
