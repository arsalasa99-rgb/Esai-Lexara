import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, MapPin, ChevronRight, Filter, 
  Map as MapIcon, Globe, Info, Activity
} from 'lucide-react';
import RuuDetail from './components/RuuDetail';
import { PROLEGNAS_DATA, PROLEGDA_DATA, RuuData, Stage } from '../../constants/legislasiData';
import { LegislasiCard } from './components/Legislasi/LegislasiCard';
import { IslandHeader } from './components/IslandHeader';

const FILTERS: (Stage | 'Semua')[] = ['Semua', 'Perencanaan', 'Penyusunan', 'Pembahasan', 'Pengesahan', 'Pengundangan'];

export default function LegislasiScreen({ initialRuuId, onClearPending }: { initialRuuId?: string | null, onClearPending?: () => void }) {
  const [tab, setTab] = useState<'nasional' | 'daerah'>('nasional');
  const [selectedRuu, setSelectedRuu] = useState<RuuData | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<Stage | 'Semua'>('Semua');
  const [selectedRegion, setSelectedRegion] = useState('Bali');
  const [isRegionSearchOpen, setIsRegionSearchOpen] = useState(false);
  const [regionSearchQuery, setRegionSearchQuery] = useState('');

  useEffect(() => {
    if (initialRuuId) {
      // Find RUU in Prolegnas
      const foundNasional = PROLEGNAS_DATA.find(r => r.id === initialRuuId);
      if (foundNasional) {
        setTab('nasional');
        setSelectedRuu(foundNasional);
        onClearPending?.();
        return;
      }

      // Find in Prolegda
      for (const region in PROLEGDA_DATA) {
        const foundDaerah = PROLEGDA_DATA[region].find(r => r.id === initialRuuId);
        if (foundDaerah) {
          setTab('daerah');
          setSelectedRegion(region);
          setSelectedRuu(foundDaerah);
          onClearPending?.();
          return;
        }
      }
    }
  }, [initialRuuId, onClearPending]);

  const regions = Object.keys(PROLEGDA_DATA);

  const filteredData = useMemo(() => {
    const data = tab === 'nasional' ? PROLEGNAS_DATA : PROLEGDA_DATA[selectedRegion] || [];
    return data.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.no.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'Semua' || item.stage === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [tab, searchQuery, activeFilter, selectedRegion]);

  const filteredRegions = useMemo(() => {
    return regions.filter(r => r.toLowerCase().includes(regionSearchQuery.toLowerCase()));
  }, [regions, regionSearchQuery]);

  if (selectedRuu) {
    return <RuuDetail ruu={selectedRuu} onBack={() => setSelectedRuu(null)} />;
  }

  return (
    <div className="flex flex-col h-full pt-28 pb-20 overflow-hidden relative max-w-md mx-auto">
      <IslandHeader title="Legislasi" icon={MapIcon} color="text-maroon-400" />
      {/* Upper Tab Switcher */}
      <div className="px-6 mb-6 shrink-0 relative z-10">
        <div className="flex p-1 glass-panel rounded-[24px] relative border-white/5 bg-white/5">
          <motion.div 
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-maroon-500 rounded-[20px] shadow-[0_0_20px_rgba(156,27,34,0.4)]"
            animate={{ left: tab === 'nasional' ? '4px' : 'calc(50% + 1px)' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          />
          <button 
            className={`flex-1 py-3 text-xs font-black font-rounded z-10 transition-colors flex items-center justify-center gap-2 ${tab === 'nasional' ? 'text-white' : 'text-white/40'}`} 
            onClick={() => setTab('nasional')}
          >
            <Globe size={14} /> PROLEGNAS
          </button>
          <button 
            className={`flex-1 py-3 text-xs font-black font-rounded z-10 transition-colors flex items-center justify-center gap-2 ${tab === 'daerah' ? 'text-white' : 'text-white/40'}`} 
            onClick={() => setTab('daerah')}
          >
            <MapIcon size={14} /> PROLEGDA
          </button>
        </div>
      </div>

      {/* Hero Header Info Card */}
      <div className="px-6 mb-6">
         <div className="glass-panel p-5 rounded-[32px] border-white/10 relative overflow-hidden bg-gradient-to-br from-indigo-500/10 to-transparent">
            <div className="flex items-center justify-between mb-2">
               <span className="text-[10px] font-black font-rounded text-indigo-400 uppercase tracking-widest">Wawasan {tab === 'nasional' ? 'Nasional' : 'Daerah'}</span>
               <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <Activity size={14} className="text-indigo-400" />
               </div>
            </div>
            <h2 className="text-sm font-black font-display text-white leading-tight mb-1">
               {tab === 'nasional' ? 'Program Legislasi Nasional 2025' : `Prioritas Legislasi ${selectedRegion}`}
            </h2>
            <p className="text-[10px] text-white/40 font-medium font-body leading-relaxed">
               {tab === 'nasional' 
                 ? 'Menyajikan daftar RUU prioritas dari DPR, Pemerintah, dan DPD untuk transparansi publik.' 
                 : 'Daftar rancangan peraturan daerah yang sedang dibahas oleh DPRD setempat.'}
            </p>
         </div>
      </div>

      {/* Toolbar: Search, Region Switcher, Filter Chips */}
      <div className="px-6 flex flex-col gap-4 mb-6">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari RUU, Nomor, atau Kata Kunci..." 
              className="w-full bg-white/5 border border-white/10 rounded-[20px] py-3.5 pl-12 pr-4 text-xs font-bold font-rounded text-white focus:bg-white/10 outline-none transition-all placeholder:text-white/20" 
            />
          </div>
          <button className="w-12 h-12 glass-panel rounded-2xl flex items-center justify-center border-white/10 shrink-0 text-white/40">
             <Filter size={18} />
          </button>
        </div>

        {tab === 'daerah' && (
          <div className="flex items-center justify-between">
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gold-400/20 flex items-center justify-center border border-gold-400/20">
                   <MapPin size={14} className="text-gold-400" />
                </div>
                <div className="flex flex-col">
                   <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.1em] font-rounded">Wilayah Aktif</span>
                   <span className="text-xs font-black text-white font-display">📍 {selectedRegion}</span>
                </div>
             </div>
             <motion.button 
               whileTap={{ scale: 0.95 }}
               onClick={() => setIsRegionSearchOpen(true)}
               className="px-4 py-2 glass-panel rounded-xl border-white/10 text-[10px] font-black font-rounded text-gold-400 uppercase tracking-widest bg-gold-400/5"
             >
               UBAH DAERAH
             </motion.button>
          </div>
        )}

        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1 snap-x -mx-6 px-6">
          {FILTERS.map((f, i) => (
             <motion.button 
                whileTap={{ scale: 0.95 }} 
                key={i} 
                onClick={() => setActiveFilter(f)}
                className={`snap-center whitespace-nowrap px-5 py-2.5 rounded-full text-[10px] font-black font-rounded border transition-all duration-300 ${activeFilter === f ? 'bg-white text-black border-white shadow-[0_10px_20px_rgba(255,255,255,0.2)]' : 'border-white/10 text-white/40 hover:bg-white/5'}`}
             >
               {f.toUpperCase()}
             </motion.button>
          ))}
        </div>
      </div>

      {/* List content */}
      <div className="flex-1 overflow-y-auto px-6 flex flex-col gap-4 pb-32 hide-scrollbar">
        {filteredData.length > 0 ? (
          <AnimatePresence mode="popLayout">
            {filteredData.map((ruu, i) => (
              <LegislasiCard key={ruu.id} ruu={ruu} index={i} onClick={() => setSelectedRuu(ruu)} />
            ))}
          </AnimatePresence>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 opacity-30">
             <Search size={48} className="mb-4" />
             <p className="text-sm font-bold font-display">Tidak menemukan data legislasi</p>
             <p className="text-xs font-medium font-body opacity-60">Coba kata kunci atau filter lain.</p>
          </div>
        )}
      </div>

      {/* Region Selection Overlay */}
      <AnimatePresence>
         {isRegionSearchOpen && (
           <motion.div 
             initial={{ opacity: 0 }} 
             animate={{ opacity: 1 }} 
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl p-6 flex flex-col pt-12"
           >
              <div className="flex justify-between items-center mb-8">
                 <h2 className="text-2xl font-black font-display text-white">Cari <span className="text-gold-400">Wilayah</span></h2>
                 <button onClick={() => setIsRegionSearchOpen(false)} className="w-10 h-10 glass-panel rounded-full flex items-center justify-center border-white/10 text-white/50">×</button>
              </div>
              <div className="relative mb-6">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                 <input 
                   autoFocus
                   type="text" 
                   value={regionSearchQuery}
                   onChange={(e) => setRegionSearchQuery(e.target.value)}
                   placeholder="Cari provinsi atau kota..." 
                   className="w-full bg-white/5 border-b border-white/20 py-4 pl-12 pr-4 text-lg font-bold font-rounded text-white focus:border-gold-400 outline-none transition-all placeholder:text-white/20" 
                 />
              </div>
              <div className="flex-1 overflow-y-auto hide-scrollbar grid grid-cols-1 gap-2">
                 {filteredRegions.map((region) => (
                    <motion.button 
                      key={region}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedRegion(region);
                        setIsRegionSearchOpen(false);
                      }}
                      className={`p-5 rounded-2xl border flex items-center justify-between transition-all ${selectedRegion === region ? 'bg-gold-400 border-gold-400 text-black' : 'glass-panel border-white/5 text-white/60'}`}
                    >
                       <span className="font-black font-display">{region}</span>
                       <ChevronRight size={20} className={selectedRegion === region ? 'text-black' : 'text-white/20'} />
                    </motion.button>
                 ))}
              </div>
           </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
}
