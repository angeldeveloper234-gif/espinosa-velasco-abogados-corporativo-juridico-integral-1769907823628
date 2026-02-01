import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="relative bg-[#030303] text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[800px]">
                {/* Map Side */}
                <div className="relative h-[400px] lg:h-auto w-full overflow-hidden">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3813.676663246877!2d-96.726589!3d17.066933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDA0JzAxLjAiTiA5NsKwNDMnMzUuNyJX!5e0!3m2!1sen!2smx!4v1620000000000!5m2!1sen!2smx" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen 
                        loading="lazy"
                        className="grayscale invert contrast-125 brightness-75"
                    ></iframe>
                    <div className="absolute inset-0 pointer-events-none border-r border-white/10 hidden lg:block" />
                </div>

                {/* Info Side */}
                <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#080808]">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif mb-12">
                            Contacto <span className="text-[#C6A87C]">Directo</span>
                        </h2>

                        <div className="space-y-12">
                            <div className="flex gap-6">
                                <MapPin className="w-6 h-6 text-[#C6A87C] flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="text-sm font-bold tracking-widest uppercase mb-2 text-zinc-400">Ubicación</h4>
                                    <p className="text-xl font-serif leading-relaxed">
                                        C. Eclipse 70 203, Zona Feb 10 2015,<br />
                                        Obrera, 68115 Oaxaca de Juárez, Oax.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <Phone className="w-6 h-6 text-[#C6A87C] flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="text-sm font-bold tracking-widest uppercase mb-2 text-zinc-400">Teléfono</h4>
                                    <a href="tel:+529511281003" className="text-xl font-serif hover:text-[#C6A87C] transition-colors">
                                        +52 951 128 1003
                                    </a>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <Mail className="w-6 h-6 text-[#C6A87C] flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="text-sm font-bold tracking-widest uppercase mb-2 text-zinc-400">Email</h4>
                                    <a href="mailto:contacto@espinosavelasco.com" className="text-xl font-serif hover:text-[#C6A87C] transition-colors">
                                        contacto@espinosavelasco.com
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}