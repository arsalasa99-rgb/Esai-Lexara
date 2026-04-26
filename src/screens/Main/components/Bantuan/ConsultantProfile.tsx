import { motion } from 'motion/react';
import { ArrowLeft, MessageSquare, Star } from 'lucide-react';

export function ConsultantProfile({ consultant, onBack, onChat }: { consultant: any, onBack: () => void, onChat: () => void }) {
   return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed inset-0 z-[60] bg-[#050000] overflow-y-auto hide-scrollbar flex flex-col pt-12">
         <div className="absolute inset-0 bg-gradient-to-b from-[#050000] to-black -z-10" />
         <div className="sticky top-0 bg-black/80 backdrop-blur-xl z-30 px-6 py-4 flex items-center justify-between border-b border-white/10">
            <button onClick={onBack} className="w-10 h-10 glass-panel rounded-full flex items-center justify-center border-white/10 hover:bg-white/10"><ArrowLeft size={18}/></button>
            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Profil Konsultan</span>
            <div className="w-10 h-10" />
         </div>

         <div className="flex flex-col gap-6 p-6 pb-24 w-full max-w-lg mx-auto">
            <div className="flex flex-col items-center text-center px-4 mb-4">
               <div className="w-24 h-24 rounded-full border-4 border-white/10 bg-gradient-to-br from-indigo-500 to-purple-500 p-1 mb-4">
                  <div className="w-full h-full bg-black rounded-full overflow-hidden"><img src={consultant.image} alt={consultant.name} className="w-full h-full object-cover" /></div>
               </div>
               <h2 className="text-xl font-black font-display leading-[1.2]">{consultant.name} <span className="text-emerald-400">✓</span></h2>
               <p className="text-xs text-white/50 mt-1 font-mono">{consultant.spec} • {consultant.type}</p>
               <div className="flex justify-center gap-6 mt-6 pt-6 border-t border-white/10 w-full">
                  <div className="flex flex-col items-center flex-1">
                     <span className="text-lg font-black text-white font-mono">{consultant.rating}</span>
                     <span className="text-[9px] uppercase tracking-widest text-white/40 mt-1 font-bold">Rating</span>
                  </div>
                  <div className="w-px bg-white/10" />
                  <div className="flex flex-col items-center flex-1">
                     <span className="text-lg font-black text-white font-mono">{consultant.reviews}</span>
                     <span className="text-[9px] uppercase tracking-widest text-white/40 mt-1 font-bold">Total Sesi</span>
                  </div>
               </div>
            </div>

            <div className="space-y-6">
               <section>
                  <h3 className="text-xs font-black uppercase tracking-widest text-white/40 border-b border-white/10 pb-2 mb-3">Tentang</h3>
                  <p className="text-sm font-body leading-relaxed text-white/80">{consultant.bio}</p>
               </section>
               <section>
                  <h3 className="text-xs font-black uppercase tracking-widest text-white/40 border-b border-white/10 pb-2 mb-3">Ulasan Terbaru</h3>
                  <div className="space-y-3">
                     {[1,2,3].map(i => (
                        <div key={i} className="glass-panel p-4 rounded-2xl border-white/5 bg-white/5">
                           <div className="flex justify-between items-center mb-2">
                              <span className="text-[10px] font-black text-white/70">Warga Anonim</span>
                              <div className="flex text-yellow-500"><Star size={10} className="fill-yellow-500"/><Star size={10} className="fill-yellow-500"/><Star size={10} className="fill-yellow-500"/><Star size={10} className="fill-yellow-500"/><Star size={10} className="fill-yellow-500"/></div>
                           </div>
                           <p className="text-xs text-white/60 font-body">"Konsultasi sangat membantu. Arahan langkah hukumnya jelas dan tidak bertele-tele."</p>
                        </div>
                     ))}
                  </div>
               </section>
            </div>
         </div>

         <div className="fixed bottom-0 left-0 right-0 p-6 z-50 bg-gradient-to-t from-black via-black/80 to-transparent">
            <button onClick={onChat} className="w-full max-w-lg mx-auto glass-panel shadow-[0_0_30px_rgba(16,185,129,0.3)] bg-emerald-500 hover:bg-emerald-400 py-4 rounded-xl text-black font-black uppercase tracking-widest text-xs flex justify-center items-center gap-2 transition-colors border-emerald-400">
               <MessageSquare size={16} /> Mulai Konsultasi
            </button>
         </div>
      </motion.div>
   );
}
