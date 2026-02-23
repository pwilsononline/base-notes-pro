import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PackageOpen, Clock, Fingerprint } from 'lucide-react';

const Card = ({ i, title, note, batch, offset_ratio }: { i: number, title: string, note: string, batch: string, offset_ratio: number }) => {
    const cardRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    // Parallax effect based on ratio
    const y = useTransform(scrollYProgress, [0, 1], [0, offset_ratio * 200]);

    return (
        <motion.div
            ref={cardRef}
            style={{ y }}
            className={`glass-panel p-6 rounded-2xl w-full md:w-[45%] md:${i % 2 !== 0 ? 'ml-auto mt-24' : 'mr-auto'} mb-12 relative overflow-hidden group hover:border-primary/50`}
        >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-chrome-800 group-hover:bg-primary transition-colors"></div>

            <div className="flex justify-between items-start mb-8 pl-2">
                <div className="bg-[#050505] border border-primary/20 px-3 py-1.5 rounded-sm font-sans font-bold text-[10px] uppercase tracking-widest text-primary flex items-center gap-2 shadow-[0_0_10px_rgba(212,175,55,0.1)]">
                    <PackageOpen className="w-3.5 h-3.5" />
                    Unboxing Log
                </div>
                <div className="font-sans font-black text-xs text-chrome-600 group-hover:text-primary transition-colors drop-shadow-sm">
                    #0{i + 1}
                </div>
            </div>

            <h4 className="font-serif font-bold text-3xl md:text-4xl text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-primary transition-all pl-2 drop-shadow-sm">{title}</h4>

            <div className="space-y-4 my-8 pl-2">
                <div className="flex justify-between border-b border-chrome-900 pb-2">
                    <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-chrome-400">Olfactive Note</span>
                    <span className="font-sans font-bold text-[10px] uppercase tracking-wider text-primary">{note}</span>
                </div>
                <div className="flex justify-between border-b border-chrome-900 pb-2">
                    <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-chrome-400">Batch Code</span>
                    <span className="font-sans font-bold text-[10px] uppercase tracking-wider text-chrome-200 flex items-center gap-1.5">
                        <Fingerprint className="w-3.5 h-3.5 text-primary" />
                        {batch}
                    </span>
                </div>
                <div className="flex justify-between pb-2">
                    <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-chrome-400">Maceration</span>
                    <span className="font-sans font-bold text-[10px] uppercase tracking-wider text-chrome-200 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-primary" />
                        142 Days
                    </span>
                </div>
            </div>

            <div className="h-48 w-full bg-[#050505] border border-chrome-900 rounded-lg overflow-hidden relative mt-4">
                {/* Placeholder for high-res photo, using gradient for now */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 to-background opacity-50 group-hover:scale-110 group-hover:opacity-80 transition-all duration-700"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-sans font-bold text-[10px] tracking-[0.2em] text-primary uppercase border border-primary/30 px-5 py-2.5 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(212,175,55,0.2)]">View Asset</span>
                </div>
            </div>
        </motion.div>
    );
};

const ArchivalExperience = () => {
    return (
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10 bg-background overflow-hidden border-t border-chrome-900">
            <div className="mb-24 text-center">
                <h3 className="font-sans font-bold text-sm tracking-widest text-primary uppercase mb-4 inline-block px-5 py-1.5 border border-primary/30 rounded-full shadow-[0_0_15px_rgba(212,175,55,0.1)]">03 // The Archive</h3>
                <h2 className="font-serif font-bold text-5xl md:text-7xl text-white mt-8 mb-6 drop-shadow-md">Digital Scent Journal</h2>
                <p className="font-sans font-semibold text-sm uppercase tracking-widest text-chrome-400 max-w-xl mx-auto leading-relaxed">
                    A chronological log of high-end acquisitions and wearing experiences.
                </p>
            </div>

            <div className="relative">
                {/* Central Timeline Line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden md:block"></div>

                <Card
                    i={0}
                    title="Baccarat Rouge 540 Extrait"
                    note="Amber Floral"
                    batch="8X01A"
                    offset_ratio={-0.3}
                />
                <Card
                    i={1}
                    title="Aventus"
                    note="Fruity Chypre"
                    batch="21W01A"
                    offset_ratio={-0.6}
                />
                <Card
                    i={2}
                    title="Grand Soir"
                    note="Amber"
                    batch="B401"
                    offset_ratio={-0.2}
                />
            </div>

            <div className="mt-24 text-center">
                <button className="text-chrome-400 hover:text-primary font-sans font-bold text-xs uppercase tracking-widest transition-colors pb-1.5 border-b border-chrome-700 hover:border-primary drop-shadow-sm">
                    Load Historic Archives
                </button>
            </div>
        </section>
    );
};

export default ArchivalExperience;
