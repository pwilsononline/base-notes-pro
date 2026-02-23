import { motion } from 'framer-motion';
import { ShieldAlert, Zap } from 'lucide-react';

const PerformanceEngine = () => {
    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10 bg-background border-t border-chrome-900">
            <div className="mb-16">
                <h3 className="font-sans font-bold text-sm tracking-widest text-primary uppercase mb-4">02 // The Engine</h3>
                <h2 className="font-serif font-bold text-5xl md:text-6xl text-white drop-shadow-md">Beast Mode Performance</h2>
                <div className="w-16 h-1 bg-primary mt-6"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Visualizer Side */}
                <div className="relative aspect-square md:aspect-video lg:aspect-square flex items-center justify-center bg-chrome-950 rounded-2xl overflow-hidden border border-chrome-900 group shadow-[0_0_50px_rgba(0,0,0,0.8)_inset]">
                    {/* Abstract radar/waveform UI */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity duration-700">
                        <div className="w-72 h-72 border border-primary/20 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] flex items-center justify-center">
                            <div className="w-56 h-56 border border-primary/40 rounded-full flex items-center justify-center">
                                <div className="w-40 h-40 border border-primary/60 rounded-full bg-primary/10"></div>
                            </div>
                        </div>
                    </div>

                    {/* Data Points */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1, type: 'spring' }}
                        className="relative z-10 glass-panel border-primary/30 p-8 rounded-full w-56 h-56 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.15)]"
                    >
                        <Zap className="text-primary w-10 h-10 mb-3 animate-pulse-glow drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
                        <span className="font-sans font-bold text-xs uppercase tracking-widest text-chrome-300 mb-1">Longevity</span>
                        <span className="font-serif font-black text-4xl text-transparent bg-clip-text bg-gradient-to-b from-white to-primary">12.5H</span>
                    </motion.div>
                </div>

                {/* Content Side */}
                <div className="space-y-12">
                    <p className="font-serif italic text-2xl md:text-3xl text-chrome-300 leading-relaxed font-light">
                        Precision tracking calculates exact threshold decay rates. Map your collection’s performance against baseline atomic weight metrics.
                    </p>

                    {/* Titanium Badge */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative inline-block overflow-hidden rounded-xl p-[1px] group"
                    >
                        <span className="absolute inset-0 bg-gradient-to-br from-white via-primary to-accent rounded-xl group-hover:opacity-100 opacity-70 transition-opacity duration-300"></span>
                        <div className="relative bg-[#050505] p-6 rounded-xl flex items-center gap-6">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-white via-primary to-accent flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                                <ShieldAlert className="w-7 h-7 text-background" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-3xl text-white tracking-wide mb-1 drop-shadow-sm">
                                    Gold Status
                                </h4>
                                <p className="font-sans font-bold text-[10px] uppercase tracking-[0.2em] text-primary">
                                    Certified Beast Mode Emitter
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-8 pt-6 border-t border-chrome-900">
                        <div>
                            <div className="font-sans font-bold text-[10px] uppercase tracking-widest text-chrome-400 mb-3">Sillage Radius</div>
                            <div className="w-full h-1.5 bg-chrome-900 rounded-full border border-chrome-800">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '85%' }}
                                    transition={{ duration: 1.2, delay: 0.4 }}
                                    className="h-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] rounded-full"
                                />
                            </div>
                        </div>
                        <div>
                            <div className="font-sans font-bold text-[10px] uppercase tracking-widest text-chrome-400 mb-3">Projection Arc</div>
                            <div className="w-full h-1.5 bg-chrome-900 rounded-full border border-chrome-800">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '92%' }}
                                    transition={{ duration: 1.2, delay: 0.5 }}
                                    className="h-full bg-primary shadow-[0_0_12px_rgba(212,175,55,0.6)] rounded-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PerformanceEngine;
