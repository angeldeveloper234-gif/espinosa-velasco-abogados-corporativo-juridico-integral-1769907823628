import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const items = [
    {
        id: "01",
        title: "Defensa Penal",
        desc: "Protección de libertad bajo el nuevo sistema acusatorio."
    },
    {
        id: "02",
        title: "Blindaje Corporativo",
        desc: "Seguridad jurídica para empresas y patrimonio."
    },
    {
        id: "03",
        title: "Amparo y Apelaciones",
        desc: "Recursos de última instancia y justicia federal."
    }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#030303] text-white relative">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
                    <h2 className="text-4xl md:text-6xl font-serif text-white">
                        Áreas de <span className="text-[#C6A87C] italic">Práctica</span>
                    </h2>
                    <p className="text-zinc-500 text-sm tracking-widest uppercase mt-4 md:mt-0">
                        Especialización Jurídica
                    </p>
                </div>

                <div className="flex flex-col">
                    {items.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-b border-white/10 py-12 hover:bg-white/5 transition-colors duration-500 cursor-pointer"
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-baseline gap-8">
                                    <span className="text-[#C6A87C] font-mono text-sm">/{item.id}</span>
                                    <h3 className="text-3xl md:text-5xl font-serif text-zinc-300 group-hover:text-white transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                                
                                <div className="flex items-center gap-8 md:pr-8">
                                    <p className="text-zinc-500 group-hover:text-zinc-300 max-w-xs text-sm leading-relaxed transition-colors">
                                        {item.desc}
                                    </p>
                                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#C6A87C] group-hover:border-[#C6A87C] group-hover:text-black transition-all duration-300">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}