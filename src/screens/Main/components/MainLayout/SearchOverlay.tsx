import { motion } from 'motion/react';
import { Search, X, ChevronRight, Scale, Shield, MapPin, Users } from 'lucide-react';

export function SearchOverlay({ onClose, query, setQuery }: { onClose: () => void, query: string, setQuery: (q: string) => void }) {
  const results = [
    { title: "RUU Ketenagakerjaan", type: "Legislasi", icon: Scale },
    { title: "Hak Asasi Manusia", type: "Edukasi", icon: Shield },
    { title: "Diskusi Publik Jakarta", type: "Partisipasi", icon: MapPin },
    { title: "Bantuan Hukum Gratis", type: "Layanan", icon: Scale },
    { title: "Komunitas Aktivis", type: "Komunitas", icon: Users },
  ].filter(r => r.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl p-6"
    >
      <div className="max-w-md mx-auto h-full flex flex-col gap-8 pt-12">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-black font-display tracking-tight">Pencarian</h2>
          <button onClick={onClose} className="p-2 glass-panel rounded-full"><X size={20} /></button>
        </div>
        
        <div className="relative group">
          <div className="absolute inset-0 bg-gold-400/20 blur-2xl rounded-[32px] opacity-0 group-focus-within:opacity-100 transition-opacity" />
          <div className="relative z-10 flex items-center gap-3 glass-panel p-5 rounded-[32px] border-white/20">
            <Search className="text-gold-400" />
            <input 
              autoFocus
              type="text" 
              placeholder="Cari fitur, isu, atau layanan..." 
              className="bg-transparent border-none outline-none w-full text-white text-lg font-body placeholder:text-white/20"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 pt-4 hide-scrollbar">
          {query.length > 0 ? (
            results.length > 0 ? (
              results.map((r, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={i}
                  className="glass-panel p-5 rounded-[28px] border-white/5 flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <r.icon size={20} className="text-gold-400" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/30 uppercase font-black tracking-widest">{r.type}</span>
                    <span className="text-white font-bold font-display">{r.title}</span>
                  </div>
                  <ChevronRight size={18} className="ml-auto text-white/20" />
                </motion.div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-48 opacity-40 gap-4">
                <Search size={48} />
                <p className="font-body text-center">Tidak ada hasil ditemukan untuk "{query}"</p>
              </div>
            )
          ) : (
            <div className="space-y-6">
              <h3 className="text-[10px] uppercase font-black text-white/30 tracking-[0.3em]">Trending Sekarang</h3>
              <div className="flex flex-wrap gap-2">
                {["#RUU2025", "#BuruhBersatu", "#LexaraAcademy", "#Keadilan", "#JakartaLegal"].map((tag, i) => (
                  <button key={i} className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold font-rounded">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
