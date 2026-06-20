import { motion } from "motion/react";

export function Header() {
  return (
    <header className="relative flex flex-col items-center justify-center pt-20 pb-16 z-10 overflow-hidden">
        {/* Hologram abstract elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute top-32 left-0 w-72 h-72 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: -50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        <motion.div
           animate={{ y: [0, -10, 0] }}
           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
           className="relative flex flex-col items-center"
        >
          {/* Back light */}
          <div className="absolute inset-0 bg-cyan-600/30 blur-[80px] rounded-full scale-[2] pointer-events-none"></div>
          
          <div className="relative border-y border-cyan-500/30 py-8 px-10 bg-black/40 backdrop-blur-md box-shadow-neon">
             <div className="absolute top-0 left-0 w-12 h-[2px] bg-cyan-400"></div>
             <div className="absolute bottom-0 right-0 w-12 h-[2px] bg-cyan-400"></div>
             <div className="absolute top-0 right-0 w-[2px] h-12 bg-cyan-400"></div>
             <div className="absolute bottom-0 left-0 w-[2px] h-12 bg-cyan-400"></div>

            <h1 className="relative text-6xl sm:text-7xl md:text-8xl font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-100 to-cyan-600 drop-shadow-[0_0_15px_rgba(0,195,255,0.6)] font-['Space_Grotesk'] text-center">
              BLACK SHARK
            </h1>
            <div className="flex items-center justify-center gap-6 mt-6">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-cyan-500/80"></div>
              <span className="text-2xl sm:text-3xl md:text-4xl text-cyan-400 font-arabic font-bold tracking-widest drop-shadow-[0_0_10px_rgba(0,195,255,0.8)]">
                المنيو
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-cyan-500/80"></div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </header>
  );
}
