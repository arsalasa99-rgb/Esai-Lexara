import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageCircle, Share2, X, Flame } from 'lucide-react';
import { MOCK_THREADS } from '../../../../constants/partisipasiData';

export function ForumSection() {
  const [activeThread, setActiveThread] = useState<any>(null);

  return (
    <div className="flex flex-col gap-6 pb-12">
      <AnimatePresence>
        {activeThread ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[60] bg-red-950 backdrop-blur-2xl flex flex-col"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-red-900 to-red-950 -z-10" />
            
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 sticky top-0 bg-red-950/80 backdrop-blur-xl z-20 pt-12">
              <h2 className="text-base font-bold truncate pr-4">Kembali ke Forum</h2>
              <button 
                onClick={() => setActiveThread(null)} 
                className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Kembali"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-red-900/50 flex flex-col items-center justify-center font-bold text-lg text-white border border-red-500/30 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${activeThread.author}`} alt="avt" />
                 </div>
                 <div className="flex flex-col">
                   <div className="flex items-center gap-2">
                     <span className="font-bold text-sm">{activeThread.author}</span>
                     <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-red-500/20 text-red-300">{activeThread.role}</span>
                   </div>
                   <span className="text-[10px] text-white/40">{activeThread.lastActive}</span>
                 </div>
               </div>
               <h1 className="text-2xl font-bold font-display leading-tight">{activeThread.title}</h1>
               <p className="text-white/70 text-base leading-relaxed p-5 bg-white/5 rounded-[24px] border border-white/5">{activeThread.body}</p>
               
               <div className="flex items-center justify-between py-4 border-y border-white/10">
                 <div className="flex gap-4">
                   <button className="flex items-center gap-2 px-4 py-2 bg-red-600/20 text-red-500 rounded-full font-bold">
                     <ArrowUp size={18} /> {activeThread.upvotes + 1}
                   </button>
                   <button className="flex items-center gap-2 px-4 py-2 bg-white/5 text-white/50 rounded-full font-bold">
                     <MessageCircle size={18} /> {activeThread.replies}
                   </button>
                 </div>
                 <button className="p-3 bg-white/5 rounded-full"><Share2 size={18} /></button>
               </div>

               <div className="pt-4 space-y-6">
                 <h3 className="font-bold">Balasan ({activeThread.replies})</h3>
                 <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/10 shrink-0" />
                    <div className="flex-1 bg-white/5 rounded-[20px] rounded-tl-none p-4 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs text-red-400">Citizen_{Math.floor(Math.random()*999)}</span>
                        <span className="text-[10px] text-white/40">5m ago</span>
                      </div>
                      <p className="text-sm text-white/80">Sangat setuju. Bukannya negara melindungi privasi rakyatnya, malah seakan-akan perusahaan punya privilese lebih karena "kepentingan sah".</p>
                      <div className="flex items-center gap-1 text-white/40 pt-2"><ArrowUp size={14} /> <span className="text-xs">42</span></div>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/10 shrink-0" />
                    <div className="flex-1 bg-white/5 rounded-[20px] rounded-tl-none p-4 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs text-emerald-400">PakarHukumDB</span>
                        <span className="text-[10px] text-white/40">15m ago</span>
                      </div>
                      <p className="text-sm text-white/80">Sebetulnya ada landasan GDPR soal kepentingan sah. Masalahnya implementasi di lapangan kita belum ada badan pengawas independen yang kuat.</p>
                      <div className="flex items-center gap-1 text-white/40 pt-2"><ArrowUp size={14} /> <span className="text-xs">15</span></div>
                    </div>
                 </div>
               </div>
            </div>
            
            <div className="p-4 border-t border-white/10 bg-red-950/80 pb-12">
               <div className="relative max-w-md mx-auto">
                 <input placeholder="Tulis balasan..." className="w-full bg-white/10 border border-white/20 focus:border-white/40 transition-colors rounded-full py-4 pl-6 pr-14 text-sm outline-none" />
                 <button className="absolute right-2 top-2 bottom-2 w-10 bg-white text-red-950 rounded-full flex items-center justify-center">
                   <ArrowUp size={18} />
                 </button>
               </div>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
             {/* Pinned Top Topic */}
             <div 
               onClick={() => setActiveThread(MOCK_THREADS[0])}
               className="relative overflow-hidden p-6 rounded-[32px] bg-gradient-to-br from-red-600 via-red-800 to-[#1a0505] shadow-[0_15px_40px_rgba(220,38,38,0.3)] active:scale-[0.98] transition-transform cursor-pointer border border-red-500/30 group"
             >
                <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/20 blur-[80px] rounded-full pointer-events-none group-hover:bg-yellow-500/30 transition-colors" />
                <div className="relative z-10 flex flex-col gap-4">
                   <div className="flex items-center gap-2">
                       <span className="px-3 py-1 bg-red-500 rounded-full text-[9px] font-black uppercase tracking-widest text-white shadow-lg flex items-center gap-1.5"><Flame size={12} /> Sedang Hangat</span>
                       <span className="text-[10px] font-medium text-white/70 bg-black/20 px-2 py-1 rounded-full backdrop-blur-sm">Dibahas oleh 12K Warga</span>
                   </div>
                   <div>
                       <h3 className="text-xl font-black font-display text-white mb-2 leading-[1.1] text-shadow-sm">{MOCK_THREADS[0].title}</h3>
                       <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">{MOCK_THREADS[0].body}</p>
                   </div>
                   <div className="flex items-center justify-between mt-2 pt-4 border-t border-white/10">
                       <div className="flex items-center gap-3">
                           <div className="flex -space-x-2">
                               <div className="w-6 h-6 rounded-full border border-red-800 bg-red-950 overflow-hidden"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=A" alt="" /></div>
                               <div className="w-6 h-6 rounded-full border border-red-800 bg-red-950 overflow-hidden"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=B" alt="" /></div>
                               <div className="w-6 h-6 rounded-full border border-red-800 bg-red-950 flex items-center justify-center text-[8px] font-bold">+99</div>
                           </div>
                           <span className="text-[10px] text-white/60">Terlibat dalam 24 jam terakhir</span>
                       </div>
                       <button className="w-8 h-8 rounded-full bg-white text-red-950 flex items-center justify-center shadow-lg"><ArrowUp size={16} /></button>
                   </div>
                </div>
             </div>

             {/* Rest of the threads */}
             {MOCK_THREADS.slice(1).map(thread => (
               <div 
                 key={thread.id} 
                 onClick={() => setActiveThread(thread)}
                 className="p-5 rounded-[28px] bg-white/5 border border-white/5 active:scale-[0.98] transition-transform cursor-pointer"
               >
                  <div className="flex gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-red-900 overflow-hidden shrink-0">
                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${thread.author}`} />
                    </div>
                    <div>
                       <div className="flex gap-2 items-center">
                         <span className="text-sm font-bold text-white">{thread.author}</span>
                         <span className="px-1.5 py-0.5 rounded bg-white/10 text-[8px] font-black uppercase text-white/50">{thread.role}</span>
                       </div>
                       <span className="text-[10px] text-white/30">{thread.lastActive}</span>
                    </div>
                  </div>
                  <h3 className="text-base font-bold mb-2 leading-tight pr-4">{thread.title}</h3>
                  <div className="flex gap-4 mt-4">
                     <span className="flex items-center gap-1.5 text-xs font-bold text-white/50"><ArrowUp size={14} className="text-red-400"/> {thread.upvotes}</span>
                     <span className="flex items-center gap-1.5 text-xs text-white/40"><MessageCircle size={14} /> {thread.replies} balasan</span>
                  </div>
               </div>
             ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
