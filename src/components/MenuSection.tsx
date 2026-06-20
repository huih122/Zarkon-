import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Icons from "lucide-react";
import { MenuCategory } from "../types";

export function MenuSection({ category, index, key }: { category: MenuCategory, index: number, key?: string | number }) {
  const [isOpen, setIsOpen] = useState(false);
  const IconComponent = (Icons as any)[category.iconName] || Icons.Circle;

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
      className="mb-8 relative"
    >
      {/* 3D ambient light effect for each section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-900/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      
      <div 
        className="flex items-center justify-between cursor-pointer group bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-cyan-900/40 hover:border-cyan-500/60 transition-all duration-300 box-shadow-neon"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-cyan-950/50 border border-cyan-500/50 rounded-xl text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-900/70 transition-all duration-300">
            <IconComponent size={28} />
          </div>
          <div className="flex items-center h-full">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500 text-shadow-neon group-hover:from-cyan-200 group-hover:to-cyan-400 transition-all">
              {category.title}
            </h2>
          </div>
        </div>
        <motion.div
           animate={{ rotate: isOpen ? 180 : 0 }}
           transition={{ duration: 0.3 }}
           className="text-cyan-400 bg-cyan-950/40 p-2 rounded-full border border-cyan-800/50 group-hover:bg-cyan-900/70"
        >
          <Icons.ChevronDown size={28} />
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 pb-6 px-2">
              {category.items.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group relative glass-panel p-6 flex flex-col justify-between overflow-hidden cursor-pointer"
                >
                  {/* Cyberpunk hovering border effect */}
                  <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-400/20 transition-colors duration-500 pointer-events-none"></div>

                  <div className="flex justify-between items-center z-10 w-full mb-3 border-b border-cyan-800/30 pb-3">
                    <span className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">{item.name}</span>
                  </div>
                  
                  <div className="flex justify-between items-end z-10 w-full mt-2">
                     <span className="text-xs text-cyan-600/70 uppercase tracking-widest font-['Space_Grotesk'] font-bold">Price</span>
                     <span className="text-2xl font-bold text-cyan-400 font-['Space_Grotesk'] text-shadow-neon group-hover:scale-110 transition-transform origin-right">
                        {item.price} <span className="text-sm text-cyan-600">IQD</span>
                     </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
