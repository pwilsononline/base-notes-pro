import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('overview');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // simple scroll spy
            const sections = ['overview', 'features', 'about'];
            const scrollPos = window.scrollY + 200; // offset

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element && element.offsetTop <= scrollPos && (element.offsetTop + element.offsetHeight) > scrollPos) {
                    setActive(section);
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Overview', id: 'overview' },
        { name: 'Features', id: 'features' },
        { name: 'About Us', id: 'about' },
        { name: 'Pricing', id: 'pricing' }
    ];

    return (
        <motion.nav
            initial={{ y: -100, x: "-50%", opacity: 0 }}
            animate={{ y: 0, x: "-50%", opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed left-1/2 z-50 transition-all duration-500 rounded-[2.5rem] glass-panel border border-chrome-800/60 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col items-center w-[95%] lg:w-max max-w-[98vw] ${scrolled ? 'top-4 py-2 px-4 md:px-6 xl:px-8 bg-[#030303]/80 backdrop-blur-2xl' : 'top-8 py-3 px-6 md:px-8 xl:px-10 bg-[#030303]/40 backdrop-blur-lg'
                }`}
        >
            <div className="flex flex-row items-center justify-between gap-4 lg:gap-6 xl:gap-8 w-full">
                <a href="/" className="group relative flex flex-col">
                    <img
                        src="/Base-notes-pro-logo-size.png"
                        alt="Base Notes Pro Logo"
                        className="h-16 lg:h-12 xl:h-[5.5rem] w-auto object-contain"
                    />
                    <div className="absolute -bottom-2 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full shadow-[0_0_8px_rgba(34,211,238,0.6)]"></div>
                </a>

                {/* Desktop Menu Links */}
                <div className="hidden lg:flex items-center space-x-4 xl:space-x-8">
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setActive(item.id);
                                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className={`group relative font-sans text-[11px] font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${active === item.id ? 'text-cyan-400' : 'text-chrome-400 hover:text-white'}`}
                        >
                            {item.name}
                            <div className={`absolute -bottom-2 left-0 h-[2px] bg-cyan-400 transition-all duration-300 shadow-[0_0_8px_rgba(34,211,238,0.6)] ${active === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></div>
                        </button>
                    ))}
                </div>

                {/* Desktop Launch Button */}
                <div className="hidden lg:flex items-center justify-end">
                    <button className="relative overflow-hidden bg-transparent hover:bg-white/5 transition-colors duration-300 px-4 xl:px-6 py-2 xl:py-2.5 rounded-full font-sans font-bold text-[9px] xl:text-[10px] tracking-widest uppercase text-white group shadow-[0_4px_15px_rgba(0,0,0,0.5)] border border-primary/30 whitespace-nowrap">
                        <span className="relative z-10">Launch System</span>
                        <div className="absolute top-0 bottom-0 left-0 w-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-rolling-highlight"></div>
                    </button>
                </div>

                {/* Mobile Menu Toggle Button */}
                <button
                    className="lg:hidden flex items-center justify-center p-2 text-chrome-400 hover:text-white transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        {isMobileMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full lg:hidden overflow-hidden"
                    >
                        <div className="flex flex-col items-center gap-6 py-6 border-t border-chrome-800/40 mt-4">
                            {navItems.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActive(item.id);
                                        setIsMobileMenuOpen(false);
                                        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className={`font-sans text-xs font-bold uppercase tracking-widest transition-colors ${active === item.id ? 'text-cyan-400' : 'text-chrome-400 hover:text-white'}`}
                                >
                                    {item.name}
                                </button>
                            ))}

                            <button className="relative overflow-hidden bg-transparent transition-colors duration-300 px-8 py-3 rounded-full font-sans font-bold text-[10px] tracking-widest uppercase text-white shadow-[0_4px_15px_rgba(0,0,0,0.5)] border border-primary mt-2">
                                <span className="relative z-10">Launch System</span>
                                <div className="absolute top-0 bottom-0 left-0 w-full bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navigation;
