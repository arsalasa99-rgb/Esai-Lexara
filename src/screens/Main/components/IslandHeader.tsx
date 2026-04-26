import { motion, AnimatePresence } from 'motion/react';
import { ReactNode, useState, useEffect } from 'react';

interface IslandHeaderProps {
  icon: any;
  title: string;
  rightAction?: ReactNode;
  color?: string;
  subtitle?: string;
}

export function IslandHeader({ icon: Icon, title, rightAction, color = "text-white", subtitle = "Sistem Aktif" }: IslandHeaderProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <motion.div 
        onClick={() => setIsExpanded(!isExpanded)}
        initial={{ y: -50, scale: 0.95 }}
        animate={{ 
           y: 0, 
           scale: 1, 
           height: isExpanded ? 140 : 64,
           borderRadius: isExpanded ? 36 : 32
        }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className={`w-full max-w-md mx-6 p-2 flex flex-col relative border shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-3xl overflow-hidden cursor-pointer group transition-colors duration-500 pointer-events-auto ${isExpanded ? 'bg-black/90 border-white/20' : 'bg-black/60 border-white/10'}`}
      >
          {/* Default Island View (Collapsed) */}
          <div className="flex justify-between items-center w-full h-[48px] px-2 shrink-0">
            <div className="flex items-center gap-3 w-[45%]">
               <div className={`w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform`}>
                 <Icon size={16} className={color} />
               </div>
               <div className="flex flex-col">
                  <span className={`text-[12px] font-black font-display tracking-widest uppercase truncate ${color} drop-shadow-md`}>{title}</span>
                  {!isExpanded && <span className="text-[8px] text-white/40 uppercase font-black tracking-widest truncate">{subtitle}</span>}
               </div>
            </div>

            <div className="flex items-center justify-center flex-1">
                {/* Visual Activity Indicator */}
                <div className={`flex items-center gap-1.5 opacity-60 transition-opacity ${isExpanded ? 'opacity-100' : 'group-hover:opacity-100'}`}>
                   <motion.div animate={{ height: [6, 16, 6] }} transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }} className={`w-1 rounded-full ${isExpanded ? 'bg-white' : 'bg-white/50'}`} />
                   <motion.div animate={{ height: [12, 6, 12] }} transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }} className={`w-1 rounded-full ${isExpanded ? 'bg-white' : 'bg-white/50'}`} />
                   <motion.div animate={{ height: [8, 14, 8] }} transition={{ repeat: Infinity, duration: 1.0, ease: "easeInOut" }} className={`w-1 rounded-full ${isExpanded ? 'bg-white' : 'bg-white/50'}`} />
                </div>
            </div>

            <div className="flex items-center justify-end gap-2 w-[45%]">
              {rightAction}
            </div>
          </div>

          {/* Expanded State Content */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div 
                initial={{ opacity: 0, filter: 'blur(10px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: 'blur(10px)', transition: { duration: 0.1 } }}
                transition={{ delay: 0.1 }}
                className="px-4 pb-3 flex justify-between items-end border-t border-white/10 mt-auto h-full"
              >
                 <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-black flex items-center gap-1">
                       <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                       Koneksi Aman
                    </span>
                    <span className="text-sm text-white/80 font-medium font-body max-w-[200px] leading-tight">
                       Sistem Lexara memantau aktivitas Anda. Modul {title} aktif.
                    </span>
                 </div>
                 <div className="flex flex-col items-end gap-1">
                    <div className="text-2xl font-black font-display text-white italic tracking-tight">
                       {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                    </div>
                    <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold">Waktu Lokal</span>
                 </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
    </div>
  );
}
