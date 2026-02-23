import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PromoVideo = () => {
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    return (
        <>
            <section className="relative bg-background py-32 px-6 border-t border-chrome-900/40 overflow-hidden">
                {/* Ambient Background Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-background to-background pointer-events-none"></div>

                <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">

                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="font-serif font-black text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white to-chrome-400 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-4"
                        >
                            THE FUTURE OF COLLECTING
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="font-sans font-bold text-xs md:text-sm tracking-[0.2em] uppercase text-cyan-400"
                        >
                            Watch The System In Action
                        </motion.p>
                    </div>

                    {/* Video Player Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        onClick={() => setIsVideoOpen(true)}
                        className="w-full relative aspect-video rounded-2xl md:rounded-[2rem] overflow-hidden glass-panel border border-chrome-700/50 shadow-[0_0_50px_rgba(0,0,0,0.8)] group cursor-pointer"
                    >
                        {/* Actual Video Player */}
                        <div className="absolute inset-0 bg-black">
                            <video
                                src="/promo-video.mp4"
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-60 transition-opacity duration-700"
                            />
                            {/* Simulated Tech UI grid overlay floating over the video */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none"></div>

                            {/* Centered Play Button Area & Call to Action */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-6">
                                <div className="relative w-20 h-20 md:w-28 md:h-28 flex items-center justify-center">
                                    {/* Outer rotating/pulsing ring */}
                                    <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-[spin_10s_linear_infinite] group-hover:border-cyan-400/80 transition-colors duration-500"></div>
                                    {/* Inner blurred glow */}
                                    <div className="absolute inset-2 rounded-full bg-cyan-500/20 blur-xl group-hover:bg-cyan-500/60 transition-colors duration-500"></div>

                                    {/* Actual Play Button */}
                                    <div className="relative z-10 w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300 shadow-[0_0_30px_rgba(34,211,238,0.2)]">
                                        <svg className="w-5 h-5 md:w-6 md:h-6 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                </div>

                                <div className="font-sans font-bold text-[9px] md:text-xs tracking-[0.3em] uppercase text-white drop-shadow-[0_0_10px_rgba(0,0,0,0.8)] px-5 py-2 bg-black/40 backdrop-blur-md rounded border border-white/10 opacity-70 group-hover:opacity-100 transition-opacity">
                                    Click To Get Sound
                                </div>
                            </div>
                        </div>

                        {/* Video decorative HUD elements */}
                        <div className="absolute top-6 left-6 font-sans font-bold text-[9px] tracking-[0.2em] text-chrome-500 uppercase flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                            Rec / 00:00:00
                        </div>
                        <div className="absolute bottom-6 right-6 font-mono text-[10px] text-chrome-600">
                            HD 1080p | 60FPS
                        </div>
                    </motion.div>

                </div>
            </section>

            {/* Full Screen Video Modal */}
            <AnimatePresence>
                {isVideoOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8"
                        onClick={() => setIsVideoOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="relative w-full max-w-6xl aspect-video bg-black rounded-xl md:rounded-2xl overflow-hidden border border-chrome-800 shadow-[0_0_60px_rgba(0,0,0,1)]"
                            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the video itself
                        >
                            <video
                                src="/promo-video.mp4"
                                autoPlay
                                controls
                                className="w-full h-full object-contain"
                            />

                            {/* Close Button */}
                            <button
                                onClick={() => setIsVideoOpen(false)}
                                className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md border border-white/10 text-white flex items-center justify-center transition-all"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default PromoVideo;
