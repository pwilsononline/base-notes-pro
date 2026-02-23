import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const defaultAnswers: Record<string, string> = {
    'features': 'Base Notes Pro offers comprehensive fragrance management including inventory tracking, budgeting analytics, cost-per-spray metrics, and a digital Scent of the Day (SOTD) journal.',
    'pricing': 'We offer four tiers: Free (up to 3 fragrances), Premium ($14.95/mo for up to 20), Executive ($29.95/mo for up to 85), and Master ($49.95/mo for 100+ bottles).',
    'free': 'Yes! Our Free tier allows you to manage up to 3 fragrances, track 3 wishlist items, and use our core SOTD and Longevity tracking features.',
    'app': 'Base Notes Pro is a cutting-edge web application designed for seamless cross-platform syncing on any device.',
    'hello': 'Welcome to Base Notes Pro AI Assistant. How can I help you optimize your collection today?',
    'hi': 'Welcome to Base Notes Pro AI Assistant. How can I help you optimize your collection today?',
};

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ text: string, sender: 'ai' | 'user' }[]>([
        { text: 'System Operational. How can I assist you with Base Notes Pro today?', sender: 'ai' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMsg = inputValue.trim();
        setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
        setInputValue('');

        // Simulate AI thinking delay
        setTimeout(() => {
            const lowerQuery = userMsg.toLowerCase();
            let matched = false;

            for (const [key, answer] of Object.entries(defaultAnswers)) {
                if (lowerQuery.includes(key)) {
                    setMessages(prev => [...prev, { text: answer, sender: 'ai' }]);
                    matched = true;
                    break;
                }
            }

            if (!matched) {
                setMessages(prev => [...prev, {
                    text: 'I cannot provide a specific answer for that. For advanced inquiries, please contact our support team at support@basenotespro.ai.',
                    sender: 'ai'
                }]);
            }
        }, 600);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.3 }}
                        className="mb-4 w-[340px] h-[450px] glass-panel border border-chrome-800/80 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden bg-[#0a0a0a]/90 backdrop-blur-3xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-chrome-800/50 bg-[#111]">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-600 to-cyan-400 flex items-center justify-center p-[1px]">
                                        <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                                            <span className="font-serif font-black text-cyan-400 text-xs">AI</span>
                                        </div>
                                    </div>
                                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#111] rounded-full"></span>
                                </div>
                                <div>
                                    <h3 className="font-sans font-bold text-xs tracking-widest uppercase text-white leading-none">Concierge</h3>
                                    <span className="font-sans text-[9px] text-cyan-400/80 tracking-widest uppercase">Base Notes OS</span>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-chrome-500 hover:text-white transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Chat History */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                            {messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs font-sans leading-relaxed shadow-sm ${msg.sender === 'user'
                                            ? 'bg-chrome-800 text-white rounded-br-sm'
                                            : 'bg-primary/10 border border-primary/20 text-chrome-200 rounded-bl-sm'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </motion.div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-3 border-t border-chrome-800/50 bg-[#0d0d0d] flex items-center gap-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Command or query..."
                                className="flex-1 bg-transparent border-none outline-none font-sans text-xs text-white placeholder:text-chrome-600 px-2"
                            />
                            <button
                                onClick={handleSend}
                                className="w-8 h-8 rounded-full bg-cyan-500/20 hover:bg-cyan-500 text-cyan-400 hover:text-background flex items-center justify-center transition-all duration-300"
                            >
                                <svg className="w-4 h-4 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Trigger Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`relative w-14 h-14 rounded-full shadow-[0_0_30px_rgba(34,211,238,0.2)] flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-chrome-800 border border-chrome-700' : 'bg-gradient-to-tr from-cyan-600 to-cyan-400 border border-cyan-300'
                    }`}
            >
                {isOpen ? (
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <>
                        <svg className="w-6 h-6 text-background relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                        <div className="absolute inset-0 rounded-full border border-cyan-300 animate-ping opacity-20"></div>
                    </>
                )}
            </motion.button>
        </div>
    );
};

export default ChatBot;
