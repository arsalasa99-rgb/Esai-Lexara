import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, ChevronRight } from 'lucide-react';
import { MOCK_REPORTS } from '../../../../constants/partisipasiData';
import { LaporWizard } from './LaporWizard';

export function LaporAduan() {
  const [view, setView] = useState<'landing'|'wizard'>('landing');

  return (
    <div className="pt-2 h-full flex flex-col">
       <AnimatePresence mode="wait">
          {view === 'landing' ? (
             <motion.div key="landing" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-6 pb-12">
                <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-tr from-red-900 to-black p-8 border border-red-500/30 shadow-[0_20px_40px_rgba(220,38,38,0.2)]">
                   <div className="absolute top-0 right-0 w-40 h-40 bg-red-600/20 blur-3xl rounded-full" />
                   <ShieldAlert size={48} className="text-red-400 mb-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
                   <h2 className="text-3xl font-black font-display tracking-tight mb-2">Ruang Aman<br/>untuk Bersuara</h2>
                   <p className="text-sm text-white/60 mb-8 max-w-[80%]">Laporkan pelanggaran undang-undang, pungli, dan diskriminasi. Dijamin 100% anonim dan diawasi lembaga independen.</p>
                   
                   <div className="flex flex-col gap-3 relative z-10">
                      <button onClick={() => setView('wizard')} className="w-full py-4 rounded-[20px] bg-white text-red-950 font-black tracking-widest uppercase text-xs shadow-xl active:scale-95 transition-transform">
                        Buat Laporan Baru
                      </button>
                      <button className="w-full py-4 rounded-[20px] bg-white/10 backdrop-blur-md border border-white/20 text-white font-black tracking-widest uppercase text-xs active:scale-95 transition-transform">
                        Laporan Saya
                      </button>
                   </div>
                </div>

                <div>
                   <h3 className="text-xs font-black uppercase tracking-widest text-white/50 mb-4 ml-2">Arsip Laporan Publik</h3>
                   <div className="space-y-3">
                      {MOCK_REPORTS.map(rep => (
                         <div key={rep.id} className="p-5 rounded-[24px] bg-white/5 border border-white/5 flex gap-4 items-center">
                            <div className="flex-1">
                               <div className="flex justify-between mb-1">
                                 <span className="text-[10px] font-black tracking-widest uppercase text-white/40">{rep.id} • {rep.date}</span>
                               </div>
                               <h4 className="font-bold text-sm mb-2">{rep.title}</h4>
                               <span className={`inline-block px-3 py-1 text-[9px] font-black uppercase tracking-widest border rounded bg-opacity-20 ${rep.status === 'Selesai' ? 'bg-emerald-500 text-emerald-400 border-emerald-500/20' : rep.status === 'Diproses' ? 'bg-amber-500 text-amber-400 border-amber-500/20' : rep.status === 'Ditindaklanjuti' ? 'bg-blue-500 text-blue-400 border-blue-500/20' : 'bg-white/20 text-white/80 border-white/20'}`}>
                                 {rep.status}
                               </span>
                            </div>
                            <ChevronRight size={20} className="text-white/20" />
                         </div>
                      ))}
                   </div>
                </div>
             </motion.div>
          ) : (
             <motion.div key="wizard" initial={{opacity:0, scale: 0.95}} animate={{opacity:1, scale: 1}} exit={{opacity:0}} className="fixed inset-0 bg-red-950 z-[60] overflow-y-auto">
                <div className="absolute inset-0 bg-gradient-to-b from-red-900 to-red-950 -z-10" />
                <LaporWizard onClose={() => setView('landing')} />
             </motion.div>
          )}
       </AnimatePresence>
    </div>
  );
}
