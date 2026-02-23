import { motion } from 'framer-motion';

const Pricing = () => {
    const tiers = [
        {
            name: 'Free',
            price: '$0',
            description: 'Essential tracking for the entry-level enthusiast.',
            features: [
                'Manage up to 3 fragrances',
                '3 Wishlist items',
                'Scent of the Day (SOTD) Journal',
                'Longevity & Performance Tracking',
            ],
            highlight: false,
        },
        {
            name: 'Premium',
            price: '$14.95',
            period: '/mo',
            description: 'Advanced analytics for the growing collection.',
            features: [
                'Manage up to 20 fragrances',
                '25 Wishlist items',
                'Weekly, Monthly, Annual budgeting',
                'Cost Per Spray Analytics',
                'Everything in the Free tier',
            ],
            highlight: true,
        },
        {
            name: 'Executive',
            price: '$29.95',
            period: '/mo',
            description: 'Comprehensive suite for serious connoisseurs.',
            features: [
                'Manage up to 85 fragrances',
                'Unlimited Wishlist items',
                'Advanced Portfolio Valuation',
                'Everything in Premium & Free tiers',
            ],
            highlight: false,
        },
        {
            name: 'Master',
            price: '$49.95',
            period: '/mo',
            description: 'Unrestricted power for the ultimate collector.',
            features: [
                'Manage 80-100+ bottles (Unlimited)',
                'Priority VIP Support',
                'Bespoke feature requests',
                'Everything in all other tiers',
            ],
            highlight: false,
        }
    ];

    return (
        <section id="pricing" className="relative bg-background py-32 px-6 border-t border-chrome-900/30 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none"></div>

            <div className="relative z-10 max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="font-originalSerif font-black text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-b from-white to-chrome-400 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-6"
                    >
                        CHOOSE YOUR TIER
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-sans font-bold text-sm tracking-widest uppercase text-chrome-400 max-w-2xl mx-auto"
                    >
                        Select the management capacity that matches your collection's scale. Upgrade at any time.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {tiers.map((tier, index) => (
                        <motion.div
                            key={tier.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative group rounded-xl p-8 transition-transform duration-500 hover:-translate-y-2 ${tier.highlight
                                    ? 'glass-panel border-primary/50 shadow-[0_0_30px_rgba(212,175,55,0.15)] bg-gradient-to-b from-[#18181b]/80 to-[#030303]'
                                    : 'bg-[#0a0a0a] border border-chrome-800/50 hover:border-chrome-500/50'
                                }`}
                        >
                            {tier.highlight && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-background px-4 py-1 rounded-full font-sans font-black text-[9px] tracking-widest uppercase">
                                    Most Popular
                                </div>
                            )}

                            <h3 className={`font-serif font-bold text-2xl tracking-widest uppercase mb-2 ${tier.highlight ? 'text-primary' : 'text-white'}`}>
                                {tier.name}
                            </h3>
                            <p className="font-sans text-xs text-chrome-400 h-10 mb-6">{tier.description}</p>

                            <div className="flex items-baseline mb-8">
                                <span className="font-sans font-black text-4xl text-white">{tier.price}</span>
                                {tier.period && <span className="font-sans font-bold text-xs text-chrome-500 ml-1">{tier.period}</span>}
                            </div>

                            <ul className="space-y-4 mb-8">
                                {tier.features.map((feature, i) => (
                                    <li key={i} className="flex items-start">
                                        <svg className={`w-4 h-4 mt-0.5 mr-3 shrink-0 ${tier.highlight ? 'text-primary' : 'text-cyan-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span className="font-sans text-xs tracking-wide text-chrome-300 leading-relaxed">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 rounded font-sans font-bold text-xs tracking-widest uppercase transition-all duration-300 ${tier.highlight
                                    ? 'liquid-metal-button text-background bg-primary hover:text-white'
                                    : 'bg-transparent border border-chrome-700 text-chrome-300 hover:bg-white/5 hover:text-white'
                                }`}>
                                Select {tier.name}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
