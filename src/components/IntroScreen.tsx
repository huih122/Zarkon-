import { motion } from 'motion/react';
import { useEffect } from 'react';

export function IntroScreen({ onComplete, key }: { onComplete: () => void, key?: string }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
    >
        <div className="absolute inset-0 bg-cyan-900/20 blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none"></div>
        
        <motion.div
           initial={{ scale: 0.8, filter: 'blur(10px)', opacity: 0 }}
           animate={{ scale: 1, filter: 'blur(0px)', opacity: 1 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="relative text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 to-blue-600 text-shadow-neon font-arabic leading-tight">
            منيو<br/>بلاك شارك
          </h1>
          <motion.div 
             animate={{ opacity: [0.3, 1, 0.3] }}
             transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
             className="h-[1px] w-2/3 max-w-xs mx-auto mt-6 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
          ></motion.div>
        </motion.div>
    </motion.div>
  );
}
