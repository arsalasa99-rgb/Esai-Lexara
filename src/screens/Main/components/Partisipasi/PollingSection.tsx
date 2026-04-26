import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThumbsUp, ThumbsDown, Users, CheckCircle2, X, Activity } from 'lucide-react';
import { MOCK_POLLS } from '../../../../constants/partisipasiData';

export function PollingSection() {
  const [votedRuu, setVotedRuu] = useState<Record<string, { type: 'setuju'|'tolak' }>>({});
  const [activePoll, setActivePoll] = useState<{ id: string, type: 'setuju'|'tolak' } | null>(null);
  const [reason, setReason] = useState('');
  const [reasonText, setReasonText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!activePoll) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setVotedRuu(p => ({ ...p, [activePoll.id]: { type: activePoll.type } }));
      setIsSubmitting(false);
      setActivePoll(null);
      setReason('');
      setReasonText('');
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-6 pb-12">
       {MOCK_POLLS.map((ruu) => (
          <motion.div 
            key={ruu.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="p-6 rounded-[32px] bg-white/[0.03] backdrop-blur-xl border border-white/10 relative overflow-hidden"
          >
             <div className="flex items-start justify-between mb-4">
                <div className="flex flex-col gap-2 flex-1 pr-4">
                   <div className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 self-start">
                     <span className="text-[10px] font-black text-white/70 uppercase tracking-widest">{ruu.stage}</span>
                   </div>
                   <h3 className="text-xl font-bold font-display leading-tight">{ruu.title}</h3>
                </div>
             </div>

             <p className="text-sm text-white/50 mb-6 font-medium leading-relaxed">
               {ruu.question}
             </p>

             {!votedRuu[ruu.id] ? (
                <div className="grid grid-cols-2 gap-4">
                   <motion.button 
                     whileTap={{ scale: 0.95 }}
                     onClick={() => setActivePoll({ id: ruu.id, type: 'setuju' })}
                     className="py-4 rounded-[20px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex flex-col items-center gap-2 relative overflow-hidden group"
                   >
                      <div className="absolute inset-0 bg-emerald-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      <ThumbsUp size={24} />
                      <span className="text-xs font-black tracking-wider uppercase">Setuju</span>
                   </motion.button>
                   <motion.button 
                     whileTap={{ scale: 0.95 }}
                     onClick={() => setActivePoll({ id: ruu.id, type: 'tolak' })}
                     className="py-4 rounded-[20px] bg-red-500/10 border border-red-500/30 text-red-500 flex flex-col items-center gap-2 relative overflow-hidden group"
                   >
                      <div className="absolute inset-0 bg-red-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      <ThumbsDown size={24} />
                      <span className="text-xs font-black tracking-wider uppercase">Tidak Setuju</span>
                   </motion.button>
                </div>
             ) : (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-5">
                   <div className="h-10 w-full bg-white/5 rounded-full overflow-hidden flex shadow-inner relative border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }} 
                        animate={{ width: `${ruu.agree}%` }}
                        className="h-full bg-emerald-500 flex items-center pl-4 shadow-[0_0_20px_rgba(16,185,129,0.5)]" 
                      />
                      <motion.div 
                        initial={{ width: 0 }} 
                        animate={{ width: `${ruu.disagree}%` }}
                        className="h-full bg-red-500 flex items-center justify-end pr-4 shadow-[0_0_20px_rgba(239,68,68,0.5)]"
                      />
                      <div className="absolute inset-0 flex justify-between px-4 items-center font-black text-[11px] mix-blend-difference text-white pointer-events-none">
                         <span>{ruu.agree}% SETUJU</span>
                         <span>{ruu.disagree}% TOLAK</span>
                      </div>
                   </div>
                   <div className="flex justify-between items-center bg-white/5 py-3 px-4 rounded-2xl">
                      <div className="flex items-center gap-2 text-white/50">
                         <Users size={14} />
                         <span className="text-[10px] font-black uppercase tracking-widest">{ruu.total.toLocaleString()} Suara</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-400">
                         <CheckCircle2 size={14} />
                         <span className="text-[9px] font-black uppercase tracking-widest">Tercatat di ProLexNas</span>
                      </div>
                   </div>
                </motion.div>
             )}
          </motion.div>
       ))}

       {/* Form Modal */}
       <AnimatePresence>
         {activePoll && (
           <motion.div 
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xl flex items-end sm:items-center justify-center sm:p-6"
           >
             <motion.div 
               initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className="w-full max-w-md bg-gray-900 border-t border-white/10 sm:border sm:rounded-[40px] rounded-t-[40px] p-6 sm:p-8 flex flex-col gap-6"
             >
               <div className="flex justify-between items-center">
                 <h2 className="text-xl font-bold font-display">Konfirmasi Suara</h2>
                 <button onClick={() => setActivePoll(null)} className="p-2 bg-white/10 rounded-full text-white/60"><X size={20}/></button>
               </div>
               
               <div className={`p-4 rounded-2xl flex items-center gap-4 ${activePoll.type === 'setuju' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                 {activePoll.type === 'setuju' ? <ThumbsUp size={28} /> : <ThumbsDown size={28} />}
                 <div>
                   <div className="text-xs font-black tracking-widest uppercase mb-1">Mendukung RUU</div>
                   <div className="text-base font-bold text-white leading-tight">{MOCK_POLLS.find(p => p.id === activePoll.id)?.title}</div>
                 </div>
               </div>

               <div className="space-y-2">
                 <label className="text-xs font-bold text-white/50 pl-2">Alasan Utamamu</label>
                 <select 
                   value={reason} onChange={e => setReason(e.target.value)}
                   className="w-full p-4 bg-white/5 border border-white/10 rounded-[20px] text-sm appearance-none outline-none focus:border-red-500 transition-colors"
                 >
                   <option value="" disabled>Pilih Kategori...</option>
                   <option value="Ekonomi">Dampak Ekonomi</option>
                   <option value="Hak Asasi">Hak Asasi Manusia</option>
                   <option value="Lingkungan">Lingkungan Hidup</option>
                   <option value="Prosedural">Cacat Prosedur / Transparansi</option>
                   <option value="Lainnya">Lainnya</option>
                 </select>
               </div>

               <div className="space-y-2">
                 <label className="text-xs font-bold text-white/50 pl-2">Jelaskan Pendapatmu (Opsional)</label>
                 <textarea 
                   value={reasonText} onChange={e => setReasonText(e.target.value)}
                   placeholder="Tuliskan argumen atau keresahanmu secara spesifik..."
                   className="w-full p-4 bg-white/5 border border-white/10 rounded-[24px] text-sm outline-none focus:border-red-500 transition-colors min-h-[120px] resize-none"
                 />
               </div>

               <button 
                 onClick={handleSubmit} disabled={isSubmitting || !reason}
                 className="w-full py-5 rounded-[24px] bg-red-600 text-white font-black tracking-[0.2em] uppercase text-sm disabled:opacity-50 disabled:bg-white/10 mt-4 flex justify-center items-center gap-2"
               >
                 {isSubmitting ? <Activity className="animate-spin" size={20} /> : 'Kirim Suara'}
               </button>
             </motion.div>
           </motion.div>
         )}
       </AnimatePresence>
    </div>
  )
}
