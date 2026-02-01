import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-end pb-24 overflow-hidden bg-[#030303]">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2000&auto=format&fit=crop" 
                    alt="Law Office" 
                    className="w-full h-full object-cover opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/80 to-transparent" />
                <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
            </div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {/* Asymmetric Layout: Content on Bottom Left */}
                    <div className="md:col-span-8 lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        >
                            {/* Floating Label */}
                            <div className="mb-8 inline-block border-l-2 border-[#C6A87C] pl-4">
                                <p className="text-[#C6A87C] text-xs tracking-[0.3em] uppercase font-sans">
                                    Est. 2015 | Top Tier Firm
                                </p>
                            </div>

                            {/* Headline HTML Structure */}
                            <h1 className="font-serif leading-none mb-8">
                                <span className="block text-white/40 italic text-4xl md:text-6xl mb-2 md:mb-4">Defensa</span>
                                <span className="block text-white text-6xl md:text-8xl font-bold tracking-tight">PENAL</span>
                                <span className="block text-[#C6A87C] text-5xl md:text-7xl ml-12 md:ml-20 mt-2">ESTRATÉGICA</span>
                            </h1>

                            <p className="text-zinc-400 text-lg md:text-xl max-w-xl leading-relaxed mb-10 font-light">
                                Protegemos su libertad y patrimonio. Litigio de alta complejidad en Oaxaca.
                            </p>

                            <Button 
                                size="lg" 
                                className="bg-[#C6A87C] text-black hover:bg-white hover:text-black rounded-none px-10 py-6 text-sm tracking-widest uppercase transition-all duration-300"
                                onClick={() => window.location.href = '#contact'}
                            >
                                Asesoría Inmediata
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}