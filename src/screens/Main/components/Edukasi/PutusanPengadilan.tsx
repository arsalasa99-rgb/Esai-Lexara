import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Info, Gavel, Calendar } from 'lucide-react';
import { JUDICIAL_REVIEWS, JudicialReview } from '../../../../constants/judicialData';
import { StatusBadge } from './StatusBadge';

export function PutusanPengadilan({ onSelect }: { onSelect: (jr: JudicialReview) => void }) {
  const [court, setCourt] = useState<'MK'|'MA'>('MK');

  const filteredData = useMemo(() => {
    return JUDICIAL_REVIEWS.filter(item => item.court === court);
  }, [court]);

  return (
    <>
      <div className="glass-panel p-5 rounded-3xl border-white/10 relative overflow-hidden bg-gradient-to-br from-gold-900/20 to-black mb-2">
         <h2 className="text-lg font-black font-display mb-2 text-white">Uji Materi & Judicial Review</h2>
         <p className="text-[10px] font-body text-white/60 leading-relaxed max-w-[90%]">
           Instrumen evaluatif publik. Pantau langsung perkara UU dan peraturan yang sedang diuji di Mahkamah Konstitusi maupun Mahkamah Agung untuk memastikan konstitusionalitas norma hukum.
         </p>
      </div>

      <div className="flex p-1 glass-panel rounded-full relative mb-4">
         <motion.div 
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white/10 rounded-full" 
            animate={{ left: court === 'MK' ? '4px' : 'calc(50%)' }} 
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
         />
         <button className={`flex-1 py-1.5 text-xs font-black font-rounded z-10 transition-colors ${court === 'MK' ? 'text-white' : 'text-white/40'}`} onClick={() => setCourt('MK')}>Mahkamah Konstitusi</button>
         <button className={`flex-1 py-1.5 text-xs font-black font-rounded z-10 transition-colors ${court === 'MA' ? 'text-white' : 'text-white/40'}`} onClick={() => setCourt('MA')}>Mahkamah Agung</button>
      </div>

      <div className="flex flex-col gap-4">
         {filteredData.map((jr) => (
           <motion.div 
             key={jr.id}
             onClick={() => onSelect(jr)}
             whileHover={{ scale: 1.01, y: -2 }} 
             whileTap={{ scale: 0.98 }} 
             className="glass-panel p-5 rounded-[28px] border-white/10 hover:border-gold-400/30 cursor-pointer transition-all group overflow-hidden relative shadow-lg"
           >
             <div className="absolute right-[-20px] -top-10 opacity-5 pointer-events-none">
                <Gavel size={120} />
             </div>
             <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 rounded-full text-[9px] font-black bg-white/10 border border-white/20 text-white font-mono tracking-tighter shadow-sm">{jr.court}</span>
                <span className="text-[10px] text-white/50 font-mono font-bold">{jr.caseNumber}</span>
             </div>
             <h3 className="font-black text-sm mb-1 font-display leading-[1.3] text-white group-hover:text-gold-400 transition-colors">{jr.targetLaw}</h3>
             <p className="text-[11px] text-white/40 font-body mb-4 font-medium flex items-center gap-1.5">
               <Info size={12} /> {jr.applicant}
             </p>
             <div className="flex items-center justify-between border-t border-white/5 pt-3">
                <StatusBadge status={jr.status} />
                <span className="text-[9px] font-mono text-white/30 flex items-center gap-1"><Calendar size={10}/> {jr.lastDate}</span>
             </div>
           </motion.div>
         ))}
      </div>
    </>
  );
}
