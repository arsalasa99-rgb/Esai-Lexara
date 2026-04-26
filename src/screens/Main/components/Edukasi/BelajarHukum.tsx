import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, Clock, PlayCircle, FileText, Image as ImageIcon } from 'lucide-react';
import { EDUKASI_DATA, EDUKASI_CATEGORIES, EdukasiContent } from '../../../../constants/edukasiData';

export function BelajarHukum({ onSelect }: { onSelect: (e: EdukasiContent) => void }) {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [search, setSearch] = useState('');

  const filteredData = useMemo(() => {
    return EDUKASI_DATA.filter(item => {
      const matchCat = activeCategory === 'Semua' || item.category === activeCategory;
      const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const featured = filteredData[0];
  const gridItems = filteredData.slice(1);

  return (
    <>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari topik hukum..." 
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-10 pr-4 text-xs focus:border-gold-400 focus:bg-white/10 outline-none transition-all placeholder:text-white/30" 
        />
      </div>
      
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 snap-x -mx-6 px-6">
        {EDUKASI_CATEGORIES.map((t, i) => (
          <motion.button 
            whileTap={{ scale: 0.95 }} 
            key={i} 
            onClick={() => setActiveCategory(t)}
            className={`snap-center whitespace-nowrap px-4 py-2 rounded-full text-[10px] font-black font-rounded border transition-all duration-300 ${activeCategory === t ? 'bg-gold-400/20 border-gold-400 text-gold-400 shadow-[0_0_15px_rgba(241,196,15,0.2)]' : 'border-white/10 text-white/50 bg-white/5 hover:bg-white/10 hover:text-white/80'}`}
          >
            {t.toUpperCase()}
          </motion.button>
        ))}
      </div>

      {featured && (
        <motion.div 
          onClick={() => onSelect(featured)}
          whileHover={{ scale: 1.02 }} 
          whileTap={{ scale: 0.98 }} 
          className="glass-panel rounded-[28px] overflow-hidden border-white/10 relative cursor-pointer group shadow-2xl"
        >
          <div className="w-full h-48 bg-gradient-to-tr from-maroon-900 to-black relative overflow-hidden flex items-center justify-center">
              {featured.image && <img src={featured.image} alt={featured.title} className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute bottom-4 left-5 right-5 z-10 text-left">
                 <span className="px-2 py-1 rounded bg-white/20 backdrop-blur-md text-[9px] font-black tracking-widest mb-2 inline-block font-rounded uppercase text-white/90">
                    FEATURED • {featured.category}
                 </span>
                 <h3 className="font-black text-lg leading-[1.2] mb-1 font-display text-white group-hover:text-gold-400 transition-colors drop-shadow-lg">{featured.title}</h3>
                 <p className="text-[10px] text-white/70 font-body line-clamp-2 leading-relaxed mb-2 max-w-[90%]">{featured.description}</p>
                 <div className="flex items-center gap-2 text-[9px] font-mono text-white/50">
                    <Clock size={10} /> {featured.readTime}
                 </div>
              </div>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-2 gap-3">
         {gridItems.map((item) => (
           <motion.div 
             key={item.id}
             onClick={() => onSelect(item)}
             whileHover={{ y: -4 }} 
             whileTap={{ scale: 0.95 }} 
             className="glass-panel p-3 rounded-2xl border-white/10 flex flex-col gap-2 cursor-pointer transition-all hover:bg-white/10 group shadow-lg"
           >
             <div className="w-full h-24 rounded-xl relative overflow-hidden bg-black/50 border border-white/5">
                {item.type === 'Video' && item.videoThumb && (
                  <>
                    <img src={item.videoThumb} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                        <PlayCircle className="text-white" size={20}/>
                      </div>
                    </div>
                  </>
                )}
                {item.type === 'Artikel' && (
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                     <FileText className="text-white/20 group-hover:text-gold-400 transition-colors absolute scale-150 opacity-20 rotate-12" size={48} />
                     <p className="text-[7px] text-white/40 font-mono text-left leading-tight line-clamp-4 relative z-10 group-hover:text-white/60 transition-colors">{item.description}</p>
                  </div>
                )}
                {item.type === 'Infografis' && item.image && (
                  <img src={item.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700" />
                )}
                <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-sm border border-white/10 flex items-center gap-1">
                   {item.type === 'Artikel' && <FileText size={8} className="text-blue-400" />}
                   {item.type === 'Video' && <PlayCircle size={8} className="text-red-400" />}
                   {item.type === 'Infografis' && <ImageIcon size={8} className="text-emerald-400" />}
                   <span className="text-[8px] font-black uppercase text-white tracking-widest">{item.type}</span>
                </div>
             </div>
             <h4 className="text-[11px] font-bold leading-tight line-clamp-2 font-display text-white group-hover:text-gold-400 transition-colors">{item.title}</h4>
             <div className="text-[9px] font-mono text-white/40 mt-auto flex items-center justify-between">
                <span>{item.category}</span>
                <span className="flex items-center gap-0.5"><Clock size={8}/>{item.readTime}</span>
             </div>
           </motion.div>
         ))}
      </div>
    </>
  );
}
