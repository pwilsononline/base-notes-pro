import { motion } from 'framer-motion';

const AboutUs = () => {
    return (
        <section id="about" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10 bg-background border-t border-chrome-900">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div>
                    <h3 className="font-sans font-bold text-sm tracking-widest text-primary uppercase mb-4">04 // Our Mission</h3>
                    <h2 className="font-serif font-bold text-5xl md:text-6xl text-white drop-shadow-md mb-8">The Philosophy of Scent.</h2>
                    <div className="w-16 h-1 bg-primary mb-8"></div>
                    <p className="font-sans text-chrome-300 leading-relaxed mb-6 font-medium">
                        Base Notes was forged from a singular obsession: to bring precision and clarity to the art of olfaction. For too long, luxury fragrance collection has relied on disjointed spreadsheets and subjective memory.
                    </p>
                    <p className="font-sans text-chrome-300 leading-relaxed mb-8 font-medium">
                        We developed a comprehensive analytics terminal—a cyber-physical bridge—allowing elite collectors to meticulously track maceration durations, value appreciation, and atomic performance metrics all in one place.
                    </p>
                    <button className="text-primary font-sans font-bold text-xs uppercase tracking-widest transition-colors pb-1.5 border-b border-chrome-700 hover:border-primary drop-shadow-sm">
                        Read the Manifesto
                    </button>
                </div>
                <div className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden glass-panel border border-chrome-800 shadow-[0_0_30px_rgba(212,175,55,0.05)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 to-background opacity-50"></div>
                    {/* Minimalist graphic */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="w-64 h-64 border-[0.5px] border-primary/20 rounded-full flex items-center justify-center">
                            <div className="w-48 h-48 border border-primary/40 rounded-full flex items-center justify-center">
                                <div className="w-32 h-32 border border-primary/60 rounded-full flex items-center justify-center bg-primary/5 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                                    <span className="font-serif text-4xl text-primary font-black">BN</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
