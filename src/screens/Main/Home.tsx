import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity,
  ShieldCheck,
  Search,
  Bell
} from 'lucide-react';
import { CitizenDashboard } from './components/Home/CitizenDashboard';
import { ViralLegislasiCarousel } from './components/Home/ViralLegislasiCarousel';
import { FeaturesGrid } from './components/Home/FeaturesGrid';
import { DetailedPhilosophySection } from './components/Home/DetailedPhilosophySection';
import { Flame, ArrowUp } from 'lucide-react';
import { MOCK_THREADS } from '../../constants/partisipasiData';

import { IslandHeader } from './components/IslandHeader';

export default function HomeScreen({ setActiveTab, onSearchClick, onNavigateRuu }: { 
  setActiveTab: (tab: string) => void, 
  onSearchClick: () => void,
  onNavigateRuu: (id: string) => void 
}) {
  return (
    <div className="flex flex-col gap-8 pb-32 pt-28 overflow-x-hidden relative max-w-md mx-auto">
      <IslandHeader 
         title="Beranda" 
         icon={ShieldCheck} 
         color="text-emerald-400" 
         rightAction={
            <>
              <button 
                onClick={(e) => { e.stopPropagation(); onSearchClick(); }}
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
               >
                 <Search size={14} />
              </button>
              <button 
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors relative"
               >
                 <Bell size={14} />
                 <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-black" />
              </button>
            </>
         }
      />
      {/* 1. Dashboard Ringkas */}
      <section className="px-6 pt-6">
        <CitizenDashboard />
      </section>

      {/* 2. Impact Nodes */}
      <section className="px-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-panel p-4 rounded-3xl border-white/5 bg-white/[0.01] flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Activity size={16} />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">Participation</span>
              <span className="text-sm font-black text-white italic">12 VOTES</span>
            </div>
          </div>
          <div className="glass-panel p-4 rounded-3xl border-white/5 bg-white/[0.01] flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <ShieldCheck size={16} />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">Verified ID</span>
              <span className="text-sm font-black text-white italic">LVL 4</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* 3. Viral Legislation News Carousel */}
      <section className="space-y-4 pt-4">
        <div className="px-6 flex justify-between items-end">
          <h2 className="text-[13px] font-black font-rounded tracking-[0.2em] flex items-center gap-2 opacity-60">
            <motion.div 
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-maroon-500" />
            </motion.div>
            ALUR <span className="text-white">VIRAL</span>
          </h2>
          <button 
            onClick={() => setActiveTab('legislasi')}
            className="text-[9px] font-black text-maroon-400/40 uppercase tracking-widest hover:text-maroon-400 transition-colors"
          >
            LIHAT SEMUA
          </button>
        </div>
        <ViralLegislasiCarousel onNavigateRuu={onNavigateRuu} />
      </section>

      {/* 3. Main Services - High Density Grid */}
      <section className="px-5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/[0.02] backdrop-blur-3xl p-8 rounded-[50px] border border-white/5 relative overflow-hidden"
        >
          <div className="absolute -left-10 -top-10 w-48 h-48 bg-maroon-500/5 blur-[80px] rounded-full" />
          
          <h2 className="text-[8px] font-black font-rounded tracking-[0.4em] mb-8 text-center relative z-10 text-white/20 uppercase">
            SISTEM <span className="text-maroon-400/50">LINTAS DIMENSI</span>
          </h2>
          <FeaturesGrid onTabChange={setActiveTab} onSearchClick={onSearchClick} />
        </motion.div>
      </section>

      {/* Forum Trending Hot Topic */}
      <section className="px-5">
         <div className="flex justify-between items-end mb-4 px-2">
            <h2 className="text-[11px] font-black font-rounded tracking-[0.2em] flex items-center gap-2 text-white/60">
              <Flame size={14} className="text-red-500" /> FORUM <span className="text-white">WARGA</span>
            </h2>
            <button 
              onClick={() => setActiveTab('partisipasi')}
              className="text-[9px] font-black text-red-500/50 uppercase tracking-widest hover:text-red-500 transition-colors"
            >
              IKUT DISKUSI
            </button>
         </div>
         
         <div 
           onClick={() => setActiveTab('partisipasi')}
           className="relative overflow-hidden p-6 rounded-[36px] bg-gradient-to-br from-red-600 via-red-800 to-[#1a0505] shadow-[0_15px_40px_rgba(220,38,38,0.2)] active:scale-[0.98] transition-transform cursor-pointer border border-red-500/30 group"
         >
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/20 blur-[80px] rounded-full pointer-events-none group-hover:bg-yellow-500/30 transition-colors" />
            <div className="relative z-10 flex flex-col gap-4">
               <div className="flex items-center gap-2">
                   <span className="px-3 py-1 bg-red-500 rounded-full text-[9px] font-black uppercase tracking-widest text-white shadow-lg flex items-center gap-1.5"><Flame size={12} /> Sedang Hangat</span>
                   <span className="text-[10px] font-medium text-white/70 bg-black/20 px-2 py-1 rounded-full backdrop-blur-sm">Dibahas {MOCK_THREADS[0].replies} Orang</span>
               </div>
               <div>
                   <h3 className="text-xl font-black font-display text-white mb-2 leading-[1.1] text-shadow-sm">{MOCK_THREADS[0].title}</h3>
                   <p className="text-xs text-white/80 line-clamp-2 leading-relaxed font-body">{MOCK_THREADS[0].body}</p>
               </div>
               <div className="flex items-center justify-between mt-2 pt-4 border-t border-white/10">
                   <div className="flex items-center gap-3">
                       <span className="text-[10px] text-white/60 uppercase font-black tracking-widest">{MOCK_THREADS[0].author} <span className="opacity-50">· {MOCK_THREADS[0].role}</span></span>
                   </div>
                   <div className="flex gap-1 items-center">
                     <span className="text-[10px] font-bold text-white/50">{MOCK_THREADS[0].upvotes}</span>
                     <button className="w-6 h-6 rounded-full bg-white/10 text-white flex items-center justify-center shrink-0"><ArrowUp size={12} /></button>
                   </div>
               </div>
            </div>
         </div>
      </section>

      {/* 4. Detailed Philosophy & Vision Section */}
      <section className="px-5">
        <DetailedPhilosophySection />
      </section>

      {/* 5. Trending Topics / Tags */}
      <section className="px-6">
        <div className="flex flex-wrap gap-2">
           {['#RUU_Ketenagakerjaan', '#OmnibusLaw', '#IKN', '#PerampasanAset', '#KeadilanDigital'].map((tag, i) => (
             <span key={i} className="px-4 py-2 rounded-2xl glass-panel border-white/5 text-[9px] font-black font-rounded text-white/30 tracking-wider">
               {tag}
             </span>
           ))}
        </div>
      </section>
    </div>
  );
}
