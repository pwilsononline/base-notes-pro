import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp, DollarSign, Activity } from 'lucide-react';

const BentoLedger = () => {
    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10 bg-background">
            <div className="mb-16">
                <h3 className="font-sans font-bold text-sm tracking-widest text-primary uppercase mb-4">01 // Financials</h3>
                <h2 className="font-serif font-bold text-5xl md:text-6xl text-white drop-shadow-md">The Financial Ledger</h2>
                <div className="w-16 h-1 bg-primary mt-6"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Real-Time Worth Card (Spans 2 columns on desktop) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="md:col-span-2 glass-panel p-8 rounded-xl flex flex-col justify-between group hover:border-primary/50 transition-colors"
                >
                    <div className="flex justify-between items-start mb-12">
                        <div className="flex items-center gap-3 text-chrome-300">
                            <Activity className="w-6 h-6 text-primary drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                            <span className="font-sans font-bold text-xs uppercase tracking-widest">Live Valuation</span>
                        </div>
                        <div className="px-4 py-1.5 bg-green-500/10 text-green-400 border border-green-500/30 rounded-full font-sans font-bold text-xs flex items-center gap-1.5 shadow-[0_0_10px_rgba(34,197,94,0.1)]">
                            <TrendingUp className="w-4 h-4" />
                            +12.4% MTD
                        </div>
                    </div>

                    <div>
                        <div className="font-serif font-black text-6xl md:text-8xl tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-primary to-accent mb-2 group-hover:animate-pulse-glow drop-shadow-[0_4px_15px_rgba(212,175,55,0.2)]">
                            $14,285.00
                        </div>
                        <p className="font-sans font-semibold text-sm text-primary uppercase tracking-widest">
                            Total Liquid Portfolio Value
                        </p>
                    </div>
                </motion.div>

                {/* CPS Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="glass-panel p-8 rounded-xl flex flex-col justify-between group hover:border-primary/50 transition-colors"
                >
                    <div className="flex justify-between items-start mb-12">
                        <div className="flex items-center gap-3 text-chrome-300">
                            <DollarSign className="w-6 h-6 text-primary drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                            <span className="font-sans font-bold text-xs uppercase tracking-widest">Avg CPS</span>
                        </div>
                        <ArrowUpRight className="w-6 h-6 text-chrome-500 group-hover:text-primary transition-colors" />
                    </div>

                    <div>
                        <div className="font-sans font-black text-5xl md:text-6xl text-white mb-2 drop-shadow-md">
                            $0.42 <span className="text-2xl text-primary font-bold">/ sp</span>
                        </div>
                        <p className="font-sans font-medium text-xs text-chrome-300 uppercase tracking-wider leading-relaxed">
                            Precision metric across 42 active bottles
                        </p>
                    </div>
                </motion.div>

                {/* Investment Budgeting */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="md:col-span-3 glass-panel p-8 rounded-xl flex flex-col md:flex-row gap-12 items-center hover:border-primary/50 transition-colors"
                >
                    <div className="w-full md:w-1/3">
                        <h4 className="font-serif font-bold text-3xl text-white mb-2 drop-shadow-sm">Acquisition Budget</h4>
                        <p className="font-sans font-semibold text-xs tracking-wider text-primary uppercase mb-6">
                            Monthly Allocation Tracker
                        </p>
                        <div className="font-sans font-black text-4xl text-white drop-shadow-md">$450 <span className="text-chrome-500 font-bold">/ $600</span></div>
                    </div>

                    <div className="w-full md:w-2/3 space-y-8">
                        {/* Progress Bar 1 */}
                        <div>
                            <div className="flex justify-between font-sans font-bold text-xs tracking-wider text-chrome-300 mb-3 uppercase">
                                <span>Monthly Progress</span>
                                <span className="text-primary">75%</span>
                            </div>
                            <div className="w-full h-3 bg-chrome-900 rounded-full overflow-hidden border border-chrome-800">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '75%' }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                                    className="h-full relative overflow-hidden bg-gradient-to-r from-chrome-600 via-primary to-accent"
                                >
                                    <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] bg-repeat-x pointer-events-none"></div>
                                </motion.div>
                            </div>
                        </div>

                        {/* Progress Bar 2 */}
                        <div>
                            <div className="flex justify-between font-sans font-bold text-xs tracking-wider text-chrome-300 mb-3 uppercase">
                                <span>Annual Target</span>
                                <span className="text-primary">42%</span>
                            </div>
                            <div className="w-full h-3 bg-chrome-900 rounded-full overflow-hidden border border-chrome-800">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '42%' }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.5, delay: 0.7, ease: "easeOut" }}
                                    className="h-full bg-gradient-to-r from-chrome-800 to-chrome-400"
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BentoLedger;
