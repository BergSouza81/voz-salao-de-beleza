import React from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingWhatsApp() {
  const WHATSAPP_NUMBER = "5585999999999"; // Coloque o número correto
  const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Gostaria de agendar um horário ou tirar dúvidas.");
  const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-500/30 transition-shadow hover:shadow-green-500/50"
      aria-label="Falar conosco no WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </motion.a>
  );
}
