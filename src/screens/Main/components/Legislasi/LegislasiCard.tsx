import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Stage } from '../../../../constants/legislasiData';

export function LegislasiCard({ ruu, index, onClick }: any) {
  const getStageColor = (stage: Stage) => {
    switch (stage) {
      case 'Perencanaan': return 'text-white/50 bg-white/5 border-white/10';
      case 'Penyusunan': return 'text-maroon-100 bg-maroon-300/10 border-maroon-300/20';
      case 'Pembahasan': return 'text-gold-400 bg-gold-400/10 border-gold-400/20';
      case 'Pengesahan': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'Pengundangan': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-white bg-white/10 border-white/20';
    }
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, x: -20 }} 
      animate={{ opacity: 1, x: 0 }} 
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.01, y: -2 }} 
      whileTap={{ scale: 0.98 }} 
      onClick={onClick} 
      className="glass-panel p-5 rounded-[28px] border-white/5 hover:border-white/10 cursor-pointer relative overflow-hidden group shadow-[0_10px_20px_rgba(0,0,0,0.3)] bg-white/[0.03]"
    >
      {/* Background static glow for active stage */}
      {ruu.progress > 0 && ruu.progress < 5 && (
        <div className="absolute right-[-20px] top-[-20px] w-24 h-24 bg-gold-400/5 blur-3xl rounded-full" />
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex flex-col gap-1">
           <span className="text-[10px] font-black font-mono text-gold-400/80 tracking-tight">{ruu.no}</span>
           <div className="flex items-center gap-2">
              <span className="text-[9px] font-bold font-rounded text-white/30 uppercase tracking-widest">{ruu.proponent}</span>
              <div className="w-1 h-1 rounded-full bg-white/10" />
              <span className="text-[9px] font-bold font-rounded text-white/30 uppercase tracking-widest">{ruu.days} Hari Lalu</span>
           </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-[9px] font-black border font-rounded uppercase tracking-widest shadow-sm ${getStageColor(ruu.stage)}`}>
          {ruu.stage}
        </span>
      </div>

      <h3 className="font-black text-sm mb-5 leading-[1.3] font-display text-white group-hover:text-gold-400 transition-colors duration-300">
        {ruu.title}
      </h3>

      {/* 5-Step Progress Bar */}
      <div className="flex items-center gap-1.5 mb-2">
         {[1, 2, 3, 4, 5].map(step => {
           const isDone = step <= ruu.progress;
           const isActive = step === ruu.progress && ruu.progress < 5;
           return (
              <div 
                key={step} 
                className={`h-2 flex-1 rounded-full relative overflow-hidden transition-all duration-500 ${
                  isDone 
                    ? (isActive ? 'bg-gold-500/30' : 'bg-maroon-400/80 shadow-[0_0_8px_rgba(156,27,34,0.3)]') 
                    : 'bg-white/5'
                }`}
              >
                {isDone && (
                  <motion.div 
                    initial={{ scaleX: 0 }} 
                    animate={{ scaleX: 1 }} 
                    transition={{ duration: 1, delay: step * 0.1 }}
                    className="absolute inset-0 origin-left bg-gradient-to-r from-maroon-600 to-maroon-300" 
                  />
                )}
                {isActive && (
                  <motion.div 
                    animate={{ x: ['-100%', '200%'] }} 
                    transition={{ repeat: Infinity, duration: 2, ease: 'linear' }} 
                    className="absolute top-0 bottom-0 w-20 bg-gradient-to-r from-transparent via-gold-400/60 to-transparent blur-[4px] z-10" 
                  />
                )}
              </div>
           );
         })}
      </div>

      <div className="flex justify-between items-center text-[10px] font-black font-rounded mt-4">
         <span className="text-white/20 tracking-widest uppercase">{ruu.progress}/5 TAHAP SELESAI</span>
         <span className="text-gold-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform tracking-widest uppercase">
           Detail Legislasi <ChevronRight size={14} className="opacity-50" />
         </span>
      </div>
    </motion.div>
  );
}
