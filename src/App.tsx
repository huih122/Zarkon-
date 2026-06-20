import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Header } from "./components/Header";
import { MenuSection } from "./components/MenuSection";
import { IntroScreen } from "./components/IntroScreen";
import { OrderScreen } from "./components/OrderScreen";
import { menuData } from "./data";
import bgImage from "./assets/images/cyber_bg_1781911344348.jpg";

export default function App() {
  const [view, setView] = useState<'intro' | 'menu' | 'order'>('intro');

  return (
    <div 
      className="min-h-screen w-full relative bg-cover bg-center bg-fixed bg-no-repeat overflow-x-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <AnimatePresence mode="wait">
        {view === 'intro' && <IntroScreen key="intro" onComplete={() => setView('menu')} />}
        {view === 'order' && <OrderScreen key="order" onBack={() => setView('menu')} />}
      </AnimatePresence>

      {/* Dark overlay for better text readability and cyberpunk vibe */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-0 fixed pointer-events-none"></div>
      
      {/* Cyberpunk Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none fixed" 
        style={{ backgroundImage: 'linear-gradient(rgba(0, 195, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 195, 255, 0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      ></div>

      {view !== 'intro' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-32"
        >
          <Header />
          
          <main className="flex flex-col gap-2">
            {menuData.map((category, index) => (
              <MenuSection key={category.id} category={category} index={index} />
            ))}
          </main>
          
          {/* Footer */}
          <footer className="mt-24 pt-8 pb-32 border-t border-cyan-900/50 text-center relative z-10 flex flex-col items-center justify-center">
              <p className="text-cyan-500/70 font-arabic text-sm md:text-base flex flex-col sm:flex-row gap-2 items-center justify-center">
                <span>صنع بواسطة وكالة زاركون ميديا</span>
                <span className="hidden sm:inline">|</span>
                <a href="https://instagram.com/zarkon_media" target="_blank" rel="noopener noreferrer" className="font-['Space_Grotesk'] tracking-wider text-cyan-400 hover:text-cyan-200 transition-colors drop-shadow-[0_0_8px_rgba(0,195,255,0.5)]" dir="ltr">
                  @zarkon_media
                </a>
              </p>
          </footer>

          {/* Floating Order Button */}
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.6, type: 'spring' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
          >
            <button
               onClick={() => setView('order')}
               className="flex items-center gap-2 px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-arabic text-xl font-bold rounded-full shadow-[0_0_20px_rgba(0,195,255,0.4)] backdrop-blur-sm border border-cyan-400 group transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">اطلب الآن</span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
