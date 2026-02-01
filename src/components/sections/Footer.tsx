export function Footer() {
    return (
        <footer className="bg-black text-white py-24 border-t border-white/10">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-[12vw] leading-none font-serif font-bold text-[#1a1a1a] select-none">
                    ESPINOSA
                </h2>
                <h2 className="text-[12vw] leading-none font-serif font-bold text-white select-none -mt-[2vw]">
                    VELASCO
                </h2>
                
                <div className="flex flex-col md:flex-row justify-between items-center mt-16 pt-8 border-t border-white/10 text-zinc-500 text-xs tracking-widest uppercase">
                    <p>© {new Date().getFullYear()} ESPINOSA VELASCO. Todos los derechos reservados.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
                        <a href="#" className="hover:text-white transition-colors">Términos Legales</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}