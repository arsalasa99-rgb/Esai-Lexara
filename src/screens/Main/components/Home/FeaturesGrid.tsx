import { motion } from 'motion/react';
import { Search, Layers, Users, BookOpen, ShieldAlert, Landmark, Globe, Activity } from 'lucide-react';

export function FeaturesGrid({ onTabChange, onSearchClick }: { onTabChange: (tab: string) => void, onSearchClick: () => void }) {
  const mainFeatures = [
    { id: 'legislasi', icon: Layers, label: 'Legislasi', color: 'text-maroon-400', bg: 'bg-maroon-500/20' },
    { id: 'partisipasi', icon: Users, label: 'Partisipasi', color: 'text-maroon-500', bg: 'bg-maroon-600/20' },
    { id: 'edukasi', icon: BookOpen, label: 'Edukasi', color: 'text-blue-400', bg: 'bg-blue-500/20' },
    { id: 'bantuan', icon: ShieldAlert, label: 'Bantuan', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
    { id: 'prolegnas', icon: Landmark, label: 'Prolegnas', color: 'text-purple-400', bg: 'bg-purple-500/20' },
    { id: 'berita', icon: Globe, label: 'Berita', color: 'text-orange-400', bg: 'bg-orange-500/20' },
    { id: 'komunitas', icon: Activity, label: 'Komunitas', color: 'text-fuchsia-400', bg: 'bg-fuchsia-500/20' },
  ];

  return (
    <div className="grid grid-cols-4 gap-y-8 relative z-10">
      {mainFeatures.map((f) => (
        <motion.button 
          key={f.id}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            if (f.id === 'prolegnas') onTabChange('legislasi');
            else if (['legislasi', 'partisipasi', 'edukasi', 'bantuan'].includes(f.id)) onTabChange(f.id);
            else onTabChange('home'); // Fallback
          }}
          className="flex flex-col items-center gap-2.5"
        >
          <div className="w-14 h-14 rounded-[22px] bg-white/[0.03] backdrop-blur-3xl border border-white/10 flex items-center justify-center shadow-lg relative group overflow-hidden">
            <f.icon size={22} className={`${f.color} drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]`} />
            <div className={`absolute inset-0 ${f.bg} opacity-0 group-hover:opacity-100 transition-opacity blur-xl`} />
          </div>
          <span className="text-[9px] font-black font-rounded text-white/30 tracking-widest uppercase">{f.label}</span>
        </motion.button>
      ))}
      <motion.button 
        whileTap={{ scale: 0.9 }}
        onClick={onSearchClick}
        className="flex flex-col items-center gap-2.5"
      >
        <div className="w-14 h-14 rounded-[22px] bg-white/[0.03] backdrop-blur-3xl border border-white/10 flex items-center justify-center shadow-lg group">
          <Search size={22} className="text-white/20 group-hover:text-gold-400 transition-colors" />
        </div>
        <span className="text-[9px] font-black font-rounded text-white/30 tracking-widest uppercase text-center">Cari</span>
      </motion.button>
    </div>
  );
}
