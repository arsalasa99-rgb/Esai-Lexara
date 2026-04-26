import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Share2, X, Info, Scale, AlertTriangle, Bookmark } from 'lucide-react';
import { JudicialReview } from '../../../../constants/judicialData';
import { StatusBadge } from './StatusBadge';

export function JudicialReviewDetail({ jr, onBack }: { jr: JudicialReview, onBack: () => void }) {
  const [showSim, setShowSim] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[60] bg-blue-950 overflow-y-auto hide-scrollbar flex flex-col pt-12"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-blue-950 -z-10" />

      <div className="sticky top-0 bg-blue-950/80 backdrop-blur-xl z-30 px-6 py-4 flex items-center justify-between border-b border-white/10">
        <span className="text-[10px] font-black font-mono text-gold-400 tracking-tighter uppercase leading-none">{jr.caseNumber}</span>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center glass-panel rounded-full hover:bg-white/20 transition-colors">
            <Share2 className="text-white" size={16}/>
          </button>
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center glass-panel rounded-full hover:bg-white/20 transition-colors">
            <X className="text-white" size={20}/>
          </button>
        </div>
      </div>

      <div className="p-6 pb-32 flex flex-col gap-8 w-full max-w-lg mx-auto">
        <section>
          <div className="flex items-center gap-2 mb-3">
             <span className="px-2 py-1 bg-white/10 rounded font-mono text-[10px] font-black text-white">{jr.court}</span>
             <StatusBadge status={jr.status} />
          </div>
          <h1 className="text-2xl font-black font-display text-white mb-2 leading-[1.2]">{jr.targetLaw}</h1>
          <p className="text-xs font-mono text-white/50 mb-6 flex items-center gap-2">
            <Info size={14}/> Pemohon: {jr.applicant}
          </p>

          <div className="p-4 bg-gold-400/10 border border-gold-400/20 rounded-2xl relative overflow-hidden shadow-[0_0_20px_rgba(241,196,15,0.05)]">
             <div className="absolute -right-4 -bottom-4 opacity-10"><Scale size={100} /></div>
             <h3 className="text-[10px] font-black uppercase tracking-widest text-gold-400 mb-2 relative z-10 flex items-center gap-2">
               <AlertTriangle size={12} /> Ringkasan Perkara (Mudah Dipahami)
             </h3>
             <p className="text-sm font-medium leading-relaxed font-body text-white/90 relative z-10">
               {jr.summary}
             </p>
          </div>
        </section>

        <section className="space-y-3">
           <h3 className="text-xs font-black uppercase tracking-widest text-white/40 border-b border-white/10 pb-2">Pasal yang Dipersoalkan</h3>
           <div className="glass-panel p-4 rounded-2xl border-white/10 font-mono text-xs text-white/80 leading-relaxed bg-white/5">
              "{jr.disputedArticle}"
           </div>
        </section>

        <section className="space-y-3">
           <h3 className="text-xs font-black uppercase tracking-widest text-emerald-400 border-b border-emerald-500/20 pb-2">Klaim / Argumen Pemohon</h3>
           <ul className="space-y-3">
             {jr.applicantArguments.map((arg, i) => (
                <li key={i} className="glass-panel p-4 rounded-2xl border-white/10 flex gap-3 bg-emerald-900/10 border-emerald-500/10">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                   <span className="text-sm font-body text-white/90">{arg}</span>
                </li>
             ))}
           </ul>
        </section>

        <section className="space-y-3">
           <h3 className="text-xs font-black uppercase tracking-widest text-blue-400 border-b border-white/10 pb-2">Tanggapan Resmi Pemerintah</h3>
           <div className="glass-panel p-4 rounded-2xl border-white/10 bg-blue-900/10 text-justify">
              <span className="text-sm font-body text-white/90 leading-relaxed">{jr.governmentResponse}</span>
           </div>
        </section>

        <section className="space-y-4">
           <h3 className="text-xs font-black uppercase tracking-widest text-white/40 border-b border-white/10 pb-2">Timeline Persidangan</h3>
           <div className="relative pl-4 border-l-2 border-white/10 space-y-6 pt-2">
             {jr.timeline.length > 0 ? jr.timeline.map((event, i) => (
                <div key={i} className="relative">
                   <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-gold-400 shadow-[0_0_10px_rgba(241,196,15,0.4)]" />
                   <div className="text-[10px] font-mono text-gold-400 mb-1">{event.date}</div>
                   <div className="text-sm font-bold text-white/90">{event.agenda}</div>
                   {event.result && <div className="text-xs text-white/50 mt-1">{event.result}</div>}
                </div>
             )) : (
                <div className="text-xs text-white/40 italic">Belum ada riwayat sidang.</div>
             )}
           </div>
        </section>

        <section className="space-y-3 mt-4 glass-panel border-gold-500/20 bg-gold-900/10 p-5 rounded-[24px]">
           <h3 className="text-xs font-black uppercase tracking-widest text-gold-400 flex items-center gap-2 mb-2">
             <Info size={14} /> Implikasi Putusan / Dampak Hukum
           </h3>
           <p className="text-sm font-body text-white/90 leading-relaxed text-justify">
             {jr.implications}
           </p>
           <button 
             onClick={() => setShowSim(true)}
             className="w-full mt-6 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-black transition-colors text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2"
           >
             <Bookmark size={14} /> Jadikan Referensi Legislasi
           </button>
        </section>
      </div>

      <AnimatePresence>
         {showSim && (
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            >
               <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="glass-panel w-full max-w-sm rounded-[32px] p-6 border-gold-400/30 bg-blue-950/90 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  <div className="w-16 h-16 rounded-full bg-gold-400/20 flex items-center justify-center text-gold-400 mx-auto mb-4 border border-gold-400/30">
                     <Bookmark size={28} />
                  </div>
                  <h3 className="text-xl font-black font-display text-center mb-2">Referensi Dimasukkan!</h3>
                  <p className="text-xs text-center text-white/60 mb-6 font-body leading-relaxed">
                     Perkara ini berhasil ditempelkan pada draft "RUU terkait" yang sedang Anda buat di sesi <span className="text-gold-400 font-bold tracking-tight">Kawal Legislasi</span>.
                  </p>
                  <button onClick={() => setShowSim(false)} className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-colors">
                     Tutup
                  </button>
               </motion.div>
            </motion.div>
         )}
      </AnimatePresence>
    </motion.div>
  );
}
