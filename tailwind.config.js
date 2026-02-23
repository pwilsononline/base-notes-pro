/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#030303', // Deepest black (Noir)
                foreground: '#ffffff', // Crisp white text
                primary: '#D4AF37', // Metallic Gold
                secondary: '#18181b', // Zinc 900 for cards/panels
                muted: '#a1a1aa', // Zinc 400 for subtext
                accent: '#FFD700', // Bright Gold for highlights
                chrome: {
                    100: '#f4f4f5',
                    200: '#e4e4e7',
                    300: '#d4d4d8',
                    400: '#a1a1aa',
                    500: '#71717a',
                    600: '#52525b',
                    700: '#3f3f46',
                    800: '#27272a',
                    900: '#18181b',
                    950: '#09090b',
                }
            },
            fontFamily: {
                sans: ['"Outfit"', 'sans-serif'],
                serif: ['"Playfair Display"', 'serif'],
                mono: ['"Outfit"', 'sans-serif'], // Redirecting old mono to the bolder sans
                originalSerif: ['"Cormorant Garamond"', 'serif'],
                marketing: ['"Poppins"', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 1s ease-in-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'flicker': 'flicker 0.15s ease-in-out',
                'rolling-highlight': 'rollingHighlight 1.2s infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.5))' },
                    '50%': { opacity: '.8', filter: 'drop-shadow(0 0 2px rgba(255,255,255,0.2))' },
                },
                flicker: {
                    '0%': { opacity: '1' },
                    '50%': { opacity: '0.8' },
                    '100%': { opacity: '1' },
                },
                rollingHighlight: {
                    '0%': { transform: 'translateX(-150%) skewX(-15deg)' },
                    '100%': { transform: 'translateX(250%) skewX(-15deg)' },
                }
            },
            container: {
                center: true,
                padding: '2rem',
                screens: {
                    '2xl': '1400px',
                },
            },
        },
    },
    plugins: [],
}
