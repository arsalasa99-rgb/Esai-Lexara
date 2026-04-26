import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, User, Lock, Search, Star, ChevronRight, Bot } from 'lucide-react';
import { CONSULTANTS } from '../../../../constants/bantuanData';

export function ConsultationTab({ onSelect }: { onSelect: (c: any) => void }) {
  const [anonMode, setAnonMode] = useState(false);
  const [filter, setFilter] = useState('Semua');

  return (
    <>
      {/* Banner */}
      <div className="relative p-6 rounded-[32px] overflow-hidden bg-gradient-to-br from-emerald-500 via-emerald-700 to-emerald-950 shadow-[0_15px_40px_rgba(16,185,129,0.3)] shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)] flex flex-col gap-4 border border-emerald-400/30">
         <div className="absolute right-[-20px] -top-10 opacity-[0.05] pointer-events-none">
            <User size={160} className="text-white" />
         </div>
         <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-40 h-40 bg-white/10 blur-[40px] rounded-full pointer-events-none" />
         
         <div className="w-12 h-12 rounded-[20px] bg-white/20 text-white flex items-center justify-center border border-white/30 backdrop-blur-md relative z-10 shadow-lg">
            <MessageSquare size={24} />
         </div>
         <div className="relative z-10">
            <h2 className="font-black text-2xl text-white mb-1.5 font-display tracking-tight text-shadow-sm">Konsultasi Hukum<br/>Aman & Terpercaya</h2>
            <p className="text-[11px] text-emerald-50 font-medium font-body leading-relaxed max-w-[90%]">Rahasia Anda dijamin 100%. Hukum bukan alat intimidasi.</p>
         </div>
         
         {/* Toggle Anon */}
         <div 
           className="p-3.5 rounded-2xl flex items-center justify-between bg-black/20 border border-black/10 backdrop-blur-md hover:bg-black/30 transition-colors cursor-pointer relative z-10 shadow-inner mt-2"
           onClick={() => setAnonMode(!anonMode)}
         >
            <div className="flex flex-col">
               <span className="text-[12px] font-black text-white font-display flex items-center gap-1.5"><Lock size={12} className={anonMode ? 'text-emerald-300' : 'text-white/60'}/> Mode Anonim</span>
               <span className="text-[10px] text-white/70 font-medium">Identitas Anda disamarkan.</span>
            </div>
            <div className={`w-11 h-6 rounded-full relative flex items-center px-1 transition-colors border shadow-inner ${anonMode ? 'bg-emerald-400 border-emerald-300' : 'bg-black/40 border-black/50'}`}>
               <motion.div layout className={`w-4 h-4 rounded-full shadow-md ${anonMode ? 'bg-white ml-auto' : 'bg-white/40'}`} />
            </div>
         </div>
      </div>

      {/* Law Talk AI Banner */}
      <motion.div 
        whileTap={{ scale: 0.98 }}
        onClick={() => onSelect({ isAI: true, name: 'Lexara AI', bio: 'Asisten hukum cerdas untuk pertanyaan instan sebelum ke konsultan manusia.', specialty: 'Hukum Umum' })}
        className="glass-panel p-1 rounded-[28px] border-emerald-400/30 bg-gradient-to-r from-emerald-500/10 via-emerald-400/5 to-transparent relative overflow-hidden cursor-pointer"
      >
        <div className="absolute inset-0 bg-emerald-400 blur-3xl opacity-5" />
        <div className="p-4 flex gap-4 items-center relative z-10">
          <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-400/30 shadow-[0_0_15px_rgba(52,211,153,0.3)] flex items-center justify-center shrink-0">
             <Bot size={24} className="text-emerald-400" />
          </div>
          <div className="flex-1 flex flex-col pt-1">
            <div className="text-[9px] font-black font-rounded text-emerald-400 uppercase tracking-widest mb-1">Respons Instan 24/7</div>
            <h3 className="text-sm font-black font-display text-white mb-0.5">Tanya Lexara AI</h3>
            <p className="text-[10px] text-white/50 leading-tight pr-4">Pengantar solusi cepat untuk masalah legalmu sebelum bertemu dengan spesialis.</p>
          </div>
          <ChevronRight size={20} className="text-emerald-400/50" />
        </div>
      </motion.div>

      {/* Search & Filter */}
      <div className="space-y-4">
         <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
            <input type="text" placeholder="Cari konsultan..." className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-10 pr-4 text-xs focus:border-emerald-500/50 outline-none transition-all" />
         </div>
         <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-6 px-6 pb-2 snap-x">
            {['Semua', 'Pidana', 'Perdata', 'Ketenagakerjaan', 'Keluarga', 'Digital'].map((f) => (
               <button 
                 key={f} onClick={() => setFilter(f)}
                 className={`snap-center whitespace-nowrap px-4 py-1.5 rounded-full text-[10px] font-black font-rounded transition-colors border ${filter===f ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-white/5 text-white/50 border-white/10 hover:bg-white/10'}`}
               >
                 {f.toUpperCase()}
               </button>
            ))}
         </div>
      </div>

      <div>
         <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-3 border-b border-white/10 pb-2">Top Konsultan</h3>
         <div className="flex flex-col gap-3">
            {CONSULTANTS.filter(c => filter === 'Semua' || c.spec.includes(filter)).map((c) => (
               <div key={c.id} className="glass-panel p-4 rounded-[24px] border-white/10 flex flex-col gap-4 relative overflow-hidden group">
                  <div className="flex gap-3">
                     <div className="w-14 h-14 rounded-2xl border-2 border-white/10 bg-gradient-to-br from-blue-500 to-indigo-500 p-0.5 shrink-0">
                        <div className="w-full h-full bg-black rounded-[14px] overflow-hidden"><img src={c.image} alt={c.name} className="w-full h-full object-cover"/></div>
                     </div>
                     <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                           <h4 className="text-sm font-black font-display text-white">{c.name} <span className="text-emerald-400">✓</span></h4>
                        </div>
                        <div className="text-[10px] text-white/60 mb-2 font-mono">{c.spec} • {c.type}</div>
                        <div className="flex items-center gap-2">
                           <span className="flex items-center gap-1 text-[10px] text-yellow-500 font-bold font-mono bg-yellow-500/10 px-1.5 py-0.5 rounded"><Star size={10} className="fill-yellow-500" /> {c.rating}</span>
                           <span className="text-[9px] text-white/40 font-mono">({c.reviews} sesi)</span>
                        </div>
                     </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                     <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-full border ${c.status==='Tersedia' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>{c.status}</span>
                     <button onClick={() => onSelect(c)} className="bg-white/10 hover:bg-white/20 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full transition-colors flex items-center gap-1">
                        Konsultasi <ChevronRight size={12}/>
                     </button>
                  </div>
               </div>
            ))}
         </div>
      </div>
      
      <div className="mt-4 pt-6 border-t border-white/10">
         <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-3">Riwayat Konsultasi</h3>
         <div className="glass-panel p-4 rounded-2xl border-white/10 flex items-center justify-between opacity-70">
            <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><MessageSquare size={14}/></div>
               <div>
                  <div className="text-xs font-bold text-white">Nadia Sastika, S.H.</div>
                  <div className="text-[10px] text-white/40">12 Feb 2026 • Selesai</div>
               </div>
            </div>
            <button className="text-[10px] text-emerald-400 font-black">Lihat</button>
         </div>
      </div>
    </>
  );
}
