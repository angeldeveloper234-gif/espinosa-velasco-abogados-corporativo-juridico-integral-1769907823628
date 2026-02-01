import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ShieldCheck } from "lucide-react";

const NOTIFICATIONS = [
    "Consulta agendada - Defensa Penal",
    "Nuevo caso aceptado en Oaxaca",
    "Asesoría Corporativa iniciada",
    "Sentencia favorable reciente"
];

export function SocialProofToast() {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const initTimer = setTimeout(() => setIsVisible(true), 5000);
        const interval = setInterval(() => {
            setIsVisible(false);
            setTimeout(() => {
                setCurrentIdx((prev) => (prev + 1) % NOTIFICATIONS.length);
                setIsVisible(true);
            }, 1000);
        }, 12000);

        return () => {
            clearTimeout(initTimer);
            clearInterval(interval);
        };
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="fixed bottom-8 left-8 z-40 bg-[#0a0a0a] border border-[#C6A87C]/20 p-4 flex items-center gap-4 max-w-sm hidden md:flex shadow-lg"
                >
                    <div className="text-[#C6A87C]">
                        <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-zinc-200 uppercase tracking-wide">
                            {NOTIFICATIONS[currentIdx]}
                        </p>
                        <p className="text-[10px] text-zinc-500 mt-1">Hace un momento</p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}