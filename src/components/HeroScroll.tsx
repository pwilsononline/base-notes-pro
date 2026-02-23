import { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const FRAME_COUNT = 81; // Limited to 81 frames matching the provided final image.
const BASE_URL = 'https://ovfosdfzjaxzqaxblqqn.supabase.co/storage/v1/object/public/Fragrance%20Tracker/Fragrance-tracker_';

const currentFrame = (index: number) => {
    return `${BASE_URL}${index.toString().padStart(3, '0')}.png`;
};

const HeroScroll = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    // Load images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === 1 && canvasRef.current) {
                    renderFrame(1, loadedImages);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    // Render frame
    const renderFrame = (index: number, imgArray: HTMLImageElement[] = images) => {
        if (!canvasRef.current || !imgArray[index - 1]) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = imgArray[index - 1];

        // Ensure canvas matches window resolution
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Calculate aspect ratio covering
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // Use motion value to animate canvas
    useTransform(scrollYProgress, (latest) => {
        const frameIndex = Math.max(1, Math.min(FRAME_COUNT, Math.ceil(latest * FRAME_COUNT)));
        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Resize handler
    useEffect(() => {
        const handleResize = () => {
            const latest = scrollYProgress.get();
            const frameIndex = Math.max(1, Math.min(FRAME_COUNT, Math.ceil(latest * FRAME_COUNT)));
            renderFrame(frameIndex);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [images, scrollYProgress]);

    // Text animations based on scroll progress
    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
    const titleY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

    const frame2Opacity = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.4], [0, 1, 1, 0]);
    const frame2Y = useTransform(scrollYProgress, [0.15, 0.25], [50, 0]);

    const frame3Opacity = useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.65], [0, 1, 1, 0]);
    const frame3Y = useTransform(scrollYProgress, [0.4, 0.5], [50, 0]);

    const frame4Opacity = useTransform(scrollYProgress, [0.65, 0.75, 0.85, 0.9], [0, 1, 1, 0]);
    const frame4Y = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);

    const frame5Opacity = useTransform(scrollYProgress, [0.9, 0.95, 1], [0, 1, 1]);
    const frame5Y = useTransform(scrollYProgress, [0.9, 0.95], [50, 0]);

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-background">
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
                {/* Overlay gradient for legibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/80 z-10 pointers-events-none" />

                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center">
                    <motion.div style={{ opacity: titleOpacity, y: titleY }} className="absolute top-36 md:top-48 flex flex-col items-center max-w-5xl px-4">
                        <h2 className="font-originalSerif font-black text-4xl md:text-6xl lg:text-7xl tracking-tight mb-4 drop-shadow-[0_4px_25px_rgba(0,0,0,1)] leading-tight text-center">
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-chrome-400 whitespace-nowrap">Effortlessly Build And Manage </span>
                            <br />
                            <span className="relative mt-2 whitespace-nowrap">
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-200">Your </span>
                                <span className="relative inline-block pb-2 px-1">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-cyan-500 font-bold">Dream Collection</span>
                                    <div className="absolute bottom-0 left-0 w-full h-[5px] bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.6)] rounded-full"></div>
                                </span>
                                <span className="text-cyan-500 font-extrabold text-[1.2em] leading-none drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">.</span>
                            </span>
                        </h2>
                    </motion.div>

                    <motion.div style={{ opacity: frame2Opacity, y: frame2Y }} className="absolute flex flex-col items-center max-w-3xl px-4 text-center">
                        <h2 className="font-marketing font-black text-5xl lg:text-7xl tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-chrome-300 drop-shadow-[0_4px_25px_rgba(0,0,0,1)] mb-6">
                            TOTAL COLLECTION VALUATION
                        </h2>
                        <p className="font-sans font-bold text-sm md:text-base tracking-widest text-chrome-300 drop-shadow-md">
                            Real-time market tracking of your entire liquid portfolio.
                        </p>
                    </motion.div>

                    <motion.div style={{ opacity: frame3Opacity, y: frame3Y }} className="absolute flex flex-col items-center max-w-3xl px-4 text-center">
                        <h2 className="font-marketing font-black text-5xl lg:text-7xl tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-chrome-300 drop-shadow-[0_4px_25px_rgba(0,0,0,1)] mb-6 max-w-[12ch] md:max-w-none mx-auto">
                            <span className="whitespace-nowrap">BEAST MODE</span>{' '}
                            <span className="whitespace-nowrap">PERFORMANCE LAB</span>
                        </h2>
                        <p className="font-sans font-bold text-sm md:text-base tracking-widest text-chrome-300 drop-shadow-md">
                            High-fidelity tracking for longevity, sillage, and projection thresholds.
                        </p>
                    </motion.div>

                    <motion.div style={{ opacity: frame4Opacity, y: frame4Y }} className="absolute flex flex-col items-center max-w-3xl px-4 text-center">
                        <h2 className="font-marketing font-black text-5xl lg:text-7xl tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-chrome-300 drop-shadow-[0_4px_25px_rgba(0,0,0,1)] mb-6">
                            COST-PER-SPRAY ANALYTICS
                        </h2>
                        <p className="font-sans font-bold text-sm md:text-base tracking-widest text-chrome-300 drop-shadow-md">
                            Precision-calculated wear metrics for every milliliter in your archive.
                        </p>
                    </motion.div>

                    <motion.div style={{ opacity: frame5Opacity, y: frame5Y }} className="absolute flex flex-col items-center max-w-3xl px-4 text-center">
                        <h2 className="font-marketing font-black text-5xl lg:text-7xl tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-chrome-300 drop-shadow-[0_4px_25px_rgba(0,0,0,1)] mb-6">
                            THE DIGITAL SCENT JOURNAL
                        </h2>
                        <p className="font-sans font-bold text-sm md:text-base tracking-widest text-chrome-300 drop-shadow-md">
                            A high-tech chronological log of daily wearings and unboxing experiences.
                        </p>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    style={{ opacity: titleOpacity }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
                >
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chrome-500">Initiate Sequence</span>
                    <div className="w-px h-12 bg-chrome-800 relative overflow-hidden">
                        <motion.div
                            animate={{ y: [0, 48] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                            className="absolute top-0 w-full h-1/2 bg-chrome-400"
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default HeroScroll;
