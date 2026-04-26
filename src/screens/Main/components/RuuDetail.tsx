import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, ChevronRight, CheckCircle2, ChevronDown, 
  ExternalLink, AlertTriangle, Download, X,
  Target, Calendar, Landmark, Sparkles,
  HandMetal, ShieldCheck, Activity
} from 'lucide-react';
import { RuuData, Stage } from '../../../constants/legislasiData';

export default function RuuDetail({ ruu, onBack }: { ruu: RuuData, onBack: () => void }) {
  const [expandedStage, setExpandedStage] = useState<Stage | null>(ruu.stage);
  const [isVoting, setIsVoting] = useState(false);
  const [voteSuccess, setVoteSuccess] = useState(false);
  const [downloadingDoc, setDownloadingDoc] = useState<string | null>(null);

  const handleDownload = (docName: string) => {
    setDownloadingDoc(docName);
    setTimeout(() => {
      setDownloadingDoc(null);
    }, 3000);
  };

  const handleVote = () => {
    setIsVoting(true);
    setTimeout(() => {
      setIsVoting(false);
      setVoteSuccess(true);
      setTimeout(() => setVoteSuccess(false), 3000);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ x: '100%' }} 
      animate={{ x: 0 }} 
      exit={{ x: '100%' }} 
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 bg-[#050000] z-[60] overflow-y-auto hide-scrollbar flex flex-col"
    >
      {/* Dynamic Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-maroon-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold-500/5 blur-[100px] rounded-full" />
      </div>

      {/* Header */}
      <div className="sticky top-0 bg-black/40 backdrop-blur-3xl z-30 px-6 py-4 flex items-center justify-between border-b border-white/5 pt-12">
        <div className="flex flex-col flex-1 overflow-hidden text-left pr-4">
          <span className="text-[10px] font-black font-mono text-gold-400 tracking-tighter uppercase">{ruu.no}</span>
          <div className="font-black text-sm font-display truncate text-white">{ruu.title}</div>
        </div>
        <motion.button 
          whileTap={{ scale: 0.9 }} 
          onClick={onBack} 
          className="w-10 h-10 shrink-0 flex items-center justify-center glass-panel rounded-full border-white/10 hover:bg-white/10 transition-colors"
        >
          <X className="text-white" size={20}/>
        </motion.button>
      </div>

      <div className="relative z-10 p-6 flex flex-col gap-8 pb-32">
        {/* Main Title Section */}
        <section>
          <div className="flex items-center gap-2 mb-3 mt-4">
             <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-1.5">
                <Target size={12} className="text-maroon-400" />
                <span className="text-[10px] font-black font-rounded text-white/70 uppercase">Informasi Utama</span>
             </div>
             <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-1.5">
                <Landmark size={12} className="text-gold-400" />
                <span className="text-[10px] font-black font-rounded text-white/70 uppercase">Pengusul: {ruu.proponent}</span>
             </div>
          </div>
          <h1 className="text-2xl font-black font-display leading-[1.2] mb-4 text-white text-left">
            {ruu.fullName}
          </h1>
          <p className="text-sm text-white/50 leading-relaxed font-body text-left">
            {ruu.description}
          </p>
        </section>

        {/* Polling Section (Sticky Incentive) */}
        <section>
          <div className="glass-panel p-6 rounded-[32px] border-white/5 bg-gradient-to-br from-gold-500/10 to-transparent flex flex-col gap-5">
            <div className="flex justify-between items-start">
               <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-black font-display italic text-white flex items-center gap-2">
                    <HandMetal size={16} className="text-gold-400" /> Partisipasi Publik
                  </h3>
                  <span className="text-[10px] font-black font-rounded text-white/30 uppercase tracking-widest">{ruu.polling.total.toLocaleString()} Suara Tercatat</span>
               </div>
               <div className="flex gap-4 text-xs font-black font-mono">
                  <span className="text-green-400">{ruu.polling.agree}% Setuju</span>
                  <span className="text-red-400">{ruu.polling.disagree}% Tolak</span>
               </div>
            </div>

            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden flex">
               <motion.div 
                 initial={{ width: 0 }} 
                 animate={{ width: `${ruu.polling.agree}%` }}
                 transition={{ duration: 1.5 }}
                 className="h-full bg-emerald-500" 
               />
               <motion.div 
                 initial={{ width: 0 }} 
                 animate={{ width: `${ruu.polling.disagree}%` }}
                 transition={{ duration: 1.5, delay: 0.2 }}
                 className="h-full bg-red-500" 
               />
            </div>
            
            <motion.button 
              whileTap={{ scale: 0.98 }}
              onClick={handleVote}
              disabled={isVoting || voteSuccess}
              className={`w-full py-5 rounded-[28px] flex items-center justify-center gap-3 text-xs font-black font-rounded shadow-2xl transition-all duration-500 relative overflow-hidden ${
                voteSuccess ? 'bg-emerald-500 text-white' : 
                isVoting ? 'bg-maroon-600/50 text-white/50' :
                'bg-gold-400 text-black'
              }`}
            >
              {isVoting ? (
                 <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                    <Activity size={20} />
                 </motion.div>
              ) : voteSuccess ? (
                <>
                  <ShieldCheck size={20} /> SUARA TERCATAT
                </>
              ) : (
                <>
                  IKUT MEMBERIKAN SUARA <ChevronRight size={16} />
                  <motion.div 
                    animate={{ x: ['-100%', '300%'] }} 
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" 
                  />
                </>
              )}
            </motion.button>
          </div>
        </section>

        {/* Official Documents with Reader Trigger */}
        <section>
          <h2 className="text-lg font-black font-display flex items-center gap-2 mb-4 text-left">
             <FileText size={20} className="text-white" />
             Naskah & <span className="text-white/40">Dokumen</span>
          </h2>
          <div className="grid grid-cols-1 gap-3">
             {ruu.documents.map((doc, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleDownload(doc.name)}
                  className="glass-panel p-4 rounded-2xl border-white/10 flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-maroon-500 group-hover:border-maroon-500 transition-colors">
                        <FileText size={20} className="text-white/40 group-hover:text-white transition-colors" />
                     </div>
                     <div className="flex flex-col text-left">
                        <span className="text-[11px] font-bold text-white group-hover:text-maroon-400 transition-colors truncate max-w-[200px]">{doc.name}</span>
                        <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">{doc.type} • 2.4 MB</span>
                     </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Download size={18} className="text-white/40 group-hover:text-white transition-colors" />
                  </div>
                </motion.div>
             ))}
          </div>
        </section>

        {/* Enhanced Controversy Points */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-black font-display flex items-center gap-2 text-left">
               <AlertTriangle size={20} className="text-maroon-400" />
               Poin <span className="text-maroon-400">Kritis</span>
            </h2>
            <span className="text-[10px] font-black font-rounded text-white/30 uppercase">Analisis Kontroversi</span>
          </div>
          <div className="flex flex-col gap-4">
            {ruu.controversies.map((point, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-5 rounded-[32px] border-white/5 relative overflow-hidden bg-white/[0.02]"
              >
                <div className="flex items-start gap-4">
                   <div className="w-10 h-10 rounded-2xl bg-maroon-500/20 flex items-center justify-center shrink-0 border border-maroon-500/30">
                      <Sparkles size={18} className="text-maroon-400" />
                   </div>
                   <div className="flex flex-col text-left">
                      <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest mb-1 italic">Isu Strategis #{i+1}</span>
                      <p className="text-sm font-bold font-display text-white italic leading-relaxed">"{point}"</p>
                      
                      <div className="mt-4 flex flex-col gap-2 p-4 bg-black/40 rounded-2xl border border-white/5">
                        <span className="text-[10px] font-black text-maroon-400 flex items-center gap-2">
                           <ShieldCheck size={12} /> Analisis Lexara AI:
                        </span>
                        <p className="text-[11px] font-medium text-white/50 leading-relaxed font-body">
                          Poin ini menjadi perdebatan karena berdampak pada kedaulatan individu dan potensi penyalahgunaan wewenang aparat. Diperlukan pengawasan berlapis dan partisipasi publik yang masif.
                        </p>
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Vertical Timeline */}
        <section>
          <h2 className="text-lg font-black font-display flex items-center gap-2 mb-6 text-left">
             <Calendar size={20} className="text-maroon-400" />
             Jejak <span className="text-maroon-400">Legislasi</span>
          </h2>
          <div className="flex flex-col gap-4">
            {ruu.timeline.map((step, i) => (
              <TimelineCard 
                key={i} 
                step={step} 
                isExpanded={expandedStage === step.stage}
                onClick={() => setExpandedStage(expandedStage === step.stage ? null : step.stage)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Secure Download Simulation Overlay */}
      <AnimatePresence>
        {downloadingDoc && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
            <motion.div 
              className="glass-panel p-8 rounded-[40px] border-white/10 bg-black/40 relative z-10 w-full max-w-sm text-center space-y-6"
            >
              <div className="w-20 h-20 rounded-full bg-maroon-500/10 border border-maroon-500/30 flex items-center justify-center mx-auto relative">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-t-maroon-500 border-r-transparent border-b-transparent border-l-transparent"
                />
                <Download size={32} className="text-maroon-400" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black font-display italic text-white leading-none uppercase">Mengunduh Dokumen</h3>
                <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] line-clamp-1 px-4">{downloadingDoc}</p>
              </div>
              <div className="flex flex-col gap-2">
                 <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 2.5, ease: "easeInOut" }}
                      className="h-full bg-maroon-500 shadow-[0_0_15px_rgba(156,27,34,0.5)]"
                    />
                 </div>
                 <span className="text-[8px] font-black text-maroon-400/60 uppercase tracking-widest italic">Secure Link Generated • 100% SECURE</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TimelineCard({ step, isExpanded, onClick }: any) {
  const isDone = step.isCompleted;
  const isActive = step.isActive;
  
  return (
    <motion.div 
      layout
      onClick={onClick}
      className={`glass-panel rounded-[32px] border-white/5 overflow-hidden cursor-pointer transition-all ${isActive ? 'ring-2 ring-gold-400/30' : ''}`}
    >
      <div className="p-5 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-2xl flex shrink-0 items-center justify-center border transition-all ${
          isDone ? 'bg-emerald-500 border-emerald-400' : 
          isActive ? 'bg-gold-500 border-gold-400 shadow-[0_0_20px_rgba(241,196,15,0.2)]' : 
          'bg-white/5 border-white/10 opacity-30'
        }`}>
          {isDone ? (
            <CheckCircle2 size={24} className="text-black" />
          ) : isActive ? (
            <div className="relative">
               <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 w-6 h-6 border-b-2 border-white rounded-full opacity-20"
               />
               <Target size={24} className="text-black" />
            </div>
          ) : (
            <div className="w-2 h-2 rounded-full bg-white/20" />
          )}
        </div>
        <div className="flex-1 text-left">
          <div className="flex items-center justify-between">
             <h3 className={`text-sm font-black font-display tracking-tight ${isDone ? 'text-emerald-400' : isActive ? 'text-gold-400' : 'text-white/20'}`}>
                {step.stage}
             </h3>
             <ChevronDown size={14} className={`text-white/20 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          </div>
          <div className="flex items-center gap-3 text-[10px] font-bold font-mono text-white/30 mt-0.5">
             <span className="flex items-center gap-1 uppercase tracking-widest"><Calendar size={10} /> {step.date}</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-5 pb-5 border-t border-white/5 pt-4"
          >
            <p className="text-[11px] text-white/50 leading-relaxed font-medium font-body mb-4 text-left">
              {step.desc}
            </p>
            <div className="flex flex-col gap-2">
              <span className="text-[9px] font-black font-rounded text-white/20 uppercase tracking-widest mb-1 text-left">Internal Data</span>
              {step.docs.map((doc: string, i: number) => (
                <div key={i} className="glass-panel p-3 rounded-xl border-white/10 flex items-center justify-between bg-white/[0.02]">
                   <div className="flex items-center gap-3">
                      <FileText size={14} className="text-gold-400" />
                      <span className="text-[10px] font-bold text-white/70">{doc}</span>
                   </div>
                   <ExternalLink size={12} className="text-white/30" />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
