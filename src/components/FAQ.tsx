import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
    {
        question: "How does the Cost-Per-Spray tracking work?",
        answer: "Our proprietary algorithm factors in your bottle volume (ml), purchase price, and the average atomizer output of that specific fragrance house. Each time you log a wear, we recalculate the exact financial depreciation of that spray against your overall portfolio value."
    },
    {
        question: "Can I manage decants and samples, or just full bottles?",
        answer: "Base Notes Pro is designed for all formats. You can log exact decant sizes (e.g., 2ml, 5ml, 10ml) and track their usage just as precisely as your 100ml flacons. The Financial Ledger automatically adjusts its valuation algorithms based on the format type."
    },
    {
        question: "Is there a limit to how many fragrances I can track on the Free tier?",
        answer: "The Free tier allows you to manage up to 3 core fragrances in your digital wardrobe, perfect for those with a curated signature rotation. Upgrading unlocks larger capacities, up to unlimited tracking on our Master tier."
    },
    {
        question: "How is the 'Beast Mode' Performance Lab data calculated?",
        answer: "Performance Lab data is crowdsourced and aggregated from our elite user base, combined with your own personal wear logs. We track ambient temperature, humidity, and skin chemistry notes to provide highly accurate longevity and projection projections."
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="relative bg-background py-32 px-6 border-t border-chrome-900/40 overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none"></div>

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="font-serif font-black text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white to-chrome-400 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-4"
                    >
                        FREQUENTLY ASKED
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-sans font-bold text-xs md:text-sm tracking-[0.2em] uppercase text-primary/80"
                    >
                        System Knowledge Base
                    </motion.p>
                </div>

                {/* Accordion Container */}
                <div className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="w-full glass-panel border border-chrome-800/60 rounded-xl overflow-hidden shadow-sm"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full px-6 py-6 flex items-center justify-between bg-white/[0.02] hover:bg-white/[0.04] transition-colors gap-4 text-left"
                            >
                                <h3 className="font-sans font-bold text-sm md:text-base text-chrome-100 tracking-wide">
                                    {faq.question}
                                </h3>
                                <div className={`relative w-8 h-8 rounded-full border flex-shrink-0 flex items-center justify-center transition-all duration-300 ${openIndex === index ? 'border-primary shadow-[0_0_15px_rgba(212,175,55,0.3)] bg-primary/10 text-primary' : 'border-chrome-700 text-chrome-500 bg-transparent'}`}>
                                    <svg
                                        className={`w-4 h-4 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : 'rotate-0'}`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-6 pb-6 pt-2 font-sans text-sm md:text-base text-chrome-400 leading-relaxed border-t border-chrome-800/30">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default FAQ;
