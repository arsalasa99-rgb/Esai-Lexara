import { useState } from 'react';
import { motion } from 'motion/react';
import { Bookmark, X, Share2, Eye, Clock, Info, ShieldCheck, Scale, PlayCircle, FileText } from 'lucide-react';
import { EDUKASI_DATA, EdukasiContent } from '../../../../constants/edukasiData';

export function EdukasiDetail({ content, onBack }: { content: EdukasiContent, onBack: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[60] bg-red-950 overflow-y-auto hide-scrollbar flex flex-col"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-red-900 to-red-950 -z-10" />
      
      <div className="sticky top-0 bg-red-950/80 backdrop-blur-xl z-30 px-6 py-4 pt-12 flex items-center justify-between border-b border-white/10">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-white/10 rounded-full border border-white/20">{content.category}</span>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center glass-panel rounded-full hover:bg-white/20 transition-colors">
            <Bookmark className="text-white" size={16}/>
          </button>
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center glass-panel rounded-full hover:bg-white/20 transition-colors">
            <X className="text-white" size={20}/>
          </button>
        </div>
      </div>

      <div className="relative w-full aspect-video bg-black flex items-center justify-center border-b border-white/10 overflow-hidden">
         {content.type === 'Video' && content.videoThumb ? (
            isPlaying ? (
               <div className="absolute inset-0 w-full h-full bg-black flex flex-col items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-red-900/40 via-black to-black" />
                  <motion.div 
                    animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-16 h-16 rounded-full bg-red-600/20 blur-xl absolute"
                  />
                  <Scale size={48} className="text-white/20 mb-4 animate-bounce relative z-10" />
                  <p className="text-xs font-mono text-white/50 relative z-10">Memutar Video...</p>
                  <p className="text-[10px] text-white/30 truncate px-6 max-w-full italic mt-2 relative z-10">"{content.title}"</p>
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 z-10">
                     <span className="text-[8px] font-mono text-white">01:23</span>
                     <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 w-1/3" />
                     </div>
                     <span className="text-[8px] font-mono text-white/50">{content.readTime}</span>
                  </div>
               </div>
            ) : (
               <>
                 <img src={content.videoThumb} alt={content.title} className="absolute inset-0 w-full h-full object-cover opacity-50" />
                 <button 
                   onClick={() => setIsPlaying(true)}
                   className="relative z-10 w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:scale-110 transition-transform"
                 >
                    <PlayCircle className="text-white" size={32} />
                 </button>
               </>
            )
         ) : content.type === 'Infografis' && content.image ? (
            <div className="absolute inset-0 overflow-y-auto hide-scrollbar bg-[#111]">
               <img src={content.image} alt={content.title} className="w-full h-auto object-cover min-h-full opacity-80" />
               <div className="absolute top-4 left-4 glass-panel border-white/20 bg-black/60 px-3 py-1 rounded-full text-[10px] font-black uppercase text-gold-400 font-display flex items-center gap-2 backdrop-blur-xl">
                  <Info size={12} /> Gulir untuk melihat detail
               </div>
            </div>
         ) : content.image ? (
            <img src={content.image} alt={content.title} className="absolute inset-0 w-full h-full object-cover" />
         ) : (
            <div className="flex flex-col items-center">
               <FileText size={48} className="text-white/20 mb-2" />
               <span className="text-white/40 font-mono text-xs uppercase tracking-widest">{content.type} RESOURCE</span>
            </div>
         )}
      </div>

      <div className="p-6 flex-1 bg-black/40">
         <h1 className="text-2xl font-black font-display leading-[1.2] mb-4 text-white">{content.title}</h1>
         <div className="flex items-center gap-4 text-xs font-mono text-white/50 mb-8 border-b border-white/10 pb-4">
            <span className="flex items-center gap-1.5"><Clock size={14}/> {content.readTime}</span>
            <span className="flex items-center gap-1.5"><Eye size={14}/> 1.2K Views</span>
            <button className="ml-auto flex items-center gap-1 text-gold-400 hover:text-gold-300">
               <Share2 size={14} /> Berbagi
            </button>
         </div>

         {content.content?.paragraphs ? (
           <div className="space-y-6 text-sm font-body text-white/80 leading-relaxed">
             {content.content.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
             ))}
             
             {content.content.keyTakeaways && content.content.keyTakeaways.length > 0 && (
               <div className="mt-8 p-6 glass-panel border-gold-400/30 bg-gold-400/5 rounded-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Info size={100} />
                 </div>
                 <h3 className="font-black text-gold-400 uppercase tracking-widest mb-4 flex items-center gap-2 text-xs relative z-10">
                    <ShieldCheck size={16} /> Key Takeaways
                 </h3>
                 <ul className="space-y-3 relative z-10">
                   {content.content.keyTakeaways.map((k, i) => (
                      <li key={i} className="flex gap-3">
                         <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                         <span className="font-medium">{k}</span>
                      </li>
                   ))}
                 </ul>
               </div>
             )}
           </div>
         ) : (
           <p className="text-white/50 text-sm italic">Konten visual tidak memiliki transkrip tertulis.</p>
         )}

         <div className="mt-12 pt-8 border-t border-white/10">
            <h3 className="text-lg font-black font-display mb-4">Artikel Terkait</h3>
            <div className="grid grid-cols-2 gap-3">
               {EDUKASI_DATA.slice(0, 2).map((item) => (
                  <div key={item.id} className="glass-panel p-3 rounded-2xl border-white/5">
                     <h4 className="text-[10px] font-bold leading-tight line-clamp-2">{item.title}</h4>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </motion.div>
  );
}
