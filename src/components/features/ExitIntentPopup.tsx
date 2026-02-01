import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ExitIntentPopup() {
    const [isVisible, setIsVisible] = useState(false);
    const [hasTriggered, setHasTriggered] = useState(false);

    useEffect(() => {
        if (sessionStorage.getItem("exit-intent-triggered")) return;

        const handleMouseLeave = (e: MouseEvent) => {
            if (e.clientY <= 0 && !hasTriggered) {
                setIsVisible(true);
                setHasTriggered(true);
                sessionStorage.setItem("exit-intent-triggered", "true");
            }
        };

        document.addEventListener("mouseleave", handleMouseLeave);
        return () => document.removeEventListener("mouseleave", handleMouseLeave);
    }, [hasTriggered]);

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        onClick={() => setIsVisible(false)}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }} 
                        animate={{ opacity: 1, scale: 1 }} 
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative bg-[#0a0a0a] border border-[#C6A87C]/30 p-8 max-w-md w-full text-center shadow-2xl"
                    >
                        <button
                            onClick={() => setIsVisible(false)}
                            className="absolute top-4 right-4 text-zinc-500 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="w-16 h-16 bg-[#C6A87C]/10 text-[#C6A87C] rounded-full flex items-center justify-center mx-auto mb-6 border border-[#C6A87C]/20">
                            <Scale className="w-8 h-8" />
                        </div>

                        <h3 className="text-2xl font-serif text-white mb-2">¿Requiere Asistencia Legal?</h3>
                        <p className="text-zinc-400 mb-8 text-sm leading-relaxed">
                            No deje pasar más tiempo. En materia penal, cada minuto cuenta para su defensa.
                        </p>

                        <Button 
                            className="w-full bg-[#C6A87C] text-black hover:bg-white rounded-none uppercase tracking-widest"
                            onClick={() => window.location.href = '#contact'}
                        >
                            Consulta Gratuita
                        </Button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}