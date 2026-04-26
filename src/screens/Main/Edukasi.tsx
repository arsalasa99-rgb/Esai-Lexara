import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Scale } from 'lucide-react';
import { EdukasiContent } from '../../constants/edukasiData';
import { JudicialReview } from '../../constants/judicialData';
import { BelajarHukum } from './components/Edukasi/BelajarHukum';
import { PutusanPengadilan } from './components/Edukasi/PutusanPengadilan';
import { EdukasiDetail } from './components/Edukasi/EdukasiDetail';
import { JudicialReviewDetail } from './components/Edukasi/JudicialReviewDetail';
import { IslandHeader } from './components/IslandHeader';

export default function EdukasiScreen() {
  const [tab, setTab] = useState<'belajar'|'putusan'>('belajar');
  const [selectedEdukasi, setSelectedEdukasi] = useState<EdukasiContent | null>(null);
  const [selectedJr, setSelectedJr] = useState<JudicialReview | null>(null);

  if (selectedEdukasi) {
    return <EdukasiDetail content={selectedEdukasi} onBack={() => setSelectedEdukasi(null)} />;
  }

  if (selectedJr) {
    return <JudicialReviewDetail jr={selectedJr} onBack={() => setSelectedJr(null)} />;
  }

  return (
    <div className="flex flex-col h-full pt-28 pb-20 overflow-hidden relative z-10 w-full max-w-lg mx-auto">
      <IslandHeader title="Edukasi" icon={BookOpen} color="text-gold-400" />
      <div className="px-6 mb-6 shrink-0 relative z-20">
        <div className="flex p-1 glass-panel rounded-full relative bg-white/5 border-white/10 shadow-lg mt-2">
          <motion.div 
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.2)]" 
            animate={{ left: tab === 'belajar' ? '4px' : 'calc(50%)' }} 
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          />
          <button 
            className={`flex-1 py-2 text-[11px] font-black font-rounded z-10 transition-colors flex items-center justify-center gap-1.5 ${tab === 'belajar' ? 'text-black' : 'text-white/60'}`} 
            onClick={() => setTab('belajar')}
          >
            <BookOpen size={14}/> BELAJAR HUKUM
          </button>
          <button 
            className={`flex-1 py-2 text-[11px] font-black font-rounded z-10 transition-colors flex items-center justify-center gap-1.5 ${tab === 'putusan' ? 'text-black' : 'text-white/60'}`} 
            onClick={() => setTab('putusan')}
          >
            <Scale size={14}/> PUTUSAN PENGADILAN
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24 hide-scrollbar">
        <AnimatePresence mode="wait">
          {tab === 'belajar' && (
             <motion.div key="belajar" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6">
               <BelajarHukum onSelect={setSelectedEdukasi} />
             </motion.div>
          )}
          {tab === 'putusan' && (
             <motion.div key="putusan" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col gap-6">
               <PutusanPengadilan onSelect={setSelectedJr} />
             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
