import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CTA() {
    return (
        <section className="py-32 bg-[#030303] text-white relative overflow-hidden border-t border-white/5">
            <div className="absolute inset-0 bg-noise opacity-10" />
            
            <div className="container mx-auto px-4 text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-7xl font-serif mb-8"
                >
                    <span className="block text-zinc-500 italic text-3xl md:text-5xl mb-4">¿Problemas Legales?</span>
                    Defendemos su Futuro.
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <Button 
                        size="lg" 
                        className="bg-[#C6A87C] text-black hover:bg-white hover:text-black rounded-none px-12 py-8 text-lg tracking-widest uppercase"
                        onClick={() => window.location.href = '#contact'}
                    >
                        Solicitar Consulta
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}