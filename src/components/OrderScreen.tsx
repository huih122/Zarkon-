import { motion } from 'motion/react';

export function OrderScreen({ onBack, key }: { onBack: () => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-blue-950/95 backdrop-blur-xl p-6"
    >
       <div className="absolute inset-0 bg-cyan-500/10 mix-blend-overlay pointer-events-none"></div>
       <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-blue-600/20 to-transparent pointer-events-none"></div>
       
       <div className="relative z-10 glass-panel border border-cyan-500/50 p-10 max-w-lg w-full text-center box-shadow-neon">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 font-arabic text-shadow-neon">
              عذراً
            </h2>
            <p className="text-xl md:text-2xl text-cyan-100 font-arabic leading-relaxed mb-10">
              لا يتوفر توصيل حالياً، لكن يمكنك زيارة القاعة والطلب مباشرة.
            </p>
            
            <button 
               onClick={onBack}
               className="px-10 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-arabic text-xl rounded-full shadow-[0_0_20px_rgba(0,195,255,0.5)] transition-all duration-300 hover:scale-105 active:scale-95"
            >
              العودة للمنيو
            </button>
          </motion.div>
       </div>
    </motion.div>
  );
}
