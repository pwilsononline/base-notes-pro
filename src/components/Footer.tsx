const Footer = () => {
    return (
        <footer className="relative bg-[#030303] pt-32 pb-12 px-6 overflow-hidden border-t border-chrome-900">
            {/* Massive Dark Gradient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none"></div>

            <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
                <h2 className="font-serif font-black text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-br from-white via-primary to-accent tracking-tighter mb-8 pb-4 drop-shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                    The Future of Your <br /> Fragrance Legacy.
                </h2>

                <p className="font-sans font-bold text-sm uppercase tracking-[0.2em] text-chrome-400 mb-16 max-w-xl mx-auto leading-relaxed drop-shadow-sm">
                    Join the elite tier of collectors managing their portfolios with surgical precision.
                </p>

                <button className="liquid-metal-button px-14 py-6 rounded border-primary/50 font-sans font-black text-sm tracking-[0.3em] uppercase text-white hover:scale-105 transition-transform duration-500 shadow-[0_0_40px_rgba(212,175,55,0.1)] hover:shadow-[0_0_60px_rgba(212,175,55,0.25)] group">
                    <span className="relative z-10 group-hover:text-primary transition-colors group-hover:animate-pulse-glow">Initiate Sign Up</span>
                </button>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto mt-32 pt-8 border-t border-chrome-900/50 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col items-center md:items-start group">
                    <img
                        src="/Base-notes-pro-logo-size.png"
                        alt="Base Notes Pro Logo"
                        className="h-20 md:h-28 w-auto object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                    />
                </div>

                <div className="flex flex-wrap justify-center gap-6 md:gap-8 font-sans font-bold text-[10px] uppercase tracking-widest text-chrome-500">
                    <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                    <a href="#" className="hover:text-primary transition-colors">Terms</a>
                    <a href="#" className="hover:text-primary transition-colors">System Status</a>
                    <a href="#" className="hover:text-white transition-colors">Login</a>
                    <a href="#" className="text-cyan-400 hover:text-cyan-300 transition-colors drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">Sign Up</a>
                </div>

                <div className="font-sans font-bold text-[10px] uppercase tracking-widest text-chrome-700">
                    © 2026 Base Notes Systems Analytics.
                </div>
            </div>
        </footer >
    );
};

export default Footer;
