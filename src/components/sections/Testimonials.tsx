import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        author: "Crystian TV",
        role: "Cliente Verificado",
        quote: "Desde el inicio mostraron profesionalismo, claridad y compromiso. Supieron orientarnos con paciencia.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    {
        author: "Ana Rosa",
        role: "Cliente Verificado",
        quote: "Es complicado confiar en internet, pero vi buenas opiniones y tomé la decisión. Me atendieron de forma inmediata.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-[#050505] text-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
                    {testimonials.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="flex flex-col"
                        >
                            <div className="relative mb-8 aspect-[4/3] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                                <img 
                                    src={item.image} 
                                    alt={item.author} 
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 left-4 bg-[#C6A87C] text-black p-2">
                                    <Quote className="w-4 h-4" />
                                </div>
                            </div>
                            
                            <blockquote className="text-2xl md:text-3xl font-serif leading-tight mb-6 text-zinc-200">
                                "{item.quote}"
                            </blockquote>
                            
                            <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                                <cite className="not-italic font-sans font-medium tracking-widest uppercase text-sm text-white">
                                    {item.author}
                                </cite>
                                <span className="text-[#C6A87C] text-xs uppercase tracking-widest">
                                    {item.role}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}