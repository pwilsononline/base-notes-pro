import { ReactLenis } from '@studio-freight/react-lenis'
import Navigation from './components/Navigation'
import HeroScroll from './components/HeroScroll'
import PromoVideo from './components/PromoVideo'
import BentoLedger from './components/BentoLedger'
import PerformanceEngine from './components/PerformanceEngine'
import ArchivalExperience from './components/ArchivalExperience'
import Pricing from './components/Pricing'
import AboutUs from './components/AboutUs'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import ChatBot from './components/ChatBot'

function App() {
    return (
        <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
            <Navigation />
            <main className="bg-background min-h-screen text-foreground font-sans relative">
                <div id="overview">
                    <HeroScroll />
                </div>
                <div className="relative z-10 bg-background">
                    <PromoVideo />
                    <div id="features">
                        <BentoLedger />
                        <PerformanceEngine />
                        <ArchivalExperience />
                    </div>
                    <AboutUs />
                    <Pricing />
                    <FAQ />
                </div>
            </main>
            <ChatBot />
            <Footer />
        </ReactLenis>
    )
}

export default App
