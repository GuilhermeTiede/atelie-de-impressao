"use client";

import { useState, useEffect } from "react";
import { Calculator } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCalculator } from "@/components/CalculatorContext";
import { trackWhatsAppClick } from "@/lib/analytics";
import { WhatsappIcon } from "@/components/WhatsappIcon";

// Link do formulário "Botão WhatsApp — site Ateliê de Impressão" no Hub: redireciona
// ao wa.me com a mensagem e o código que marca o lead como vindo deste site.
const WHATSAPP_URL = "https://hub.asuperficie.com.br/f/50991072f73c6747620a/whatsapp";

export function FloatingCTA() {
  const { openCalculator, isOpen } = useCalculator();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past 50% of viewport height
      setVisible(window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hide when calculator modal is open
  if (isOpen) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("floating_cta", "direct")}
            className="bg-[#25D366] text-white p-4 flex items-center justify-center shadow-2xl hover:bg-[#1ebe5b] transition-colors rounded-full"
            aria-label="Fale pelo WhatsApp"
          >
            <WhatsappIcon className="w-6 h-6" />
          </a>
          <button
            onClick={() => openCalculator("floating_cta")}
            className="bg-black text-white p-4 sm:pl-5 sm:pr-6 sm:py-3.5 flex items-center justify-center gap-3 shadow-2xl hover:bg-gray-800 transition-colors group rounded-full sm:rounded-none"
            aria-label="Solicitar orçamento"
          >
            <Calculator className="w-6 h-6 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-label uppercase tracking-widest font-medium hidden sm:inline">
              Calcular preço
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
