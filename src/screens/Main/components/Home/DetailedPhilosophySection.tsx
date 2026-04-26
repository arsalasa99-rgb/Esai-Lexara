import { motion } from 'motion/react';
import { Landmark, Users, Scale, ChevronRight } from 'lucide-react';

export function DetailedPhilosophySection() {
  const missions = [
    { title: "Transparansi Prolegnas", desc: "Digitalisasi total proses legislasi untuk pengawasan rakyat.", icon: Landmark, color: 'text-maroon-400' },
    { title: "Demokrasi Digital", desc: "Membangun sistem partisipasi aktif dari 38 provinsi.", icon: Users, color: 'text-maroon-500' },
    { title: "Keadilan Untuk Semua", desc: "Akses hukum gratis bagi masyarakat kurang mampu.", icon: Scale, color: 'text-blue-400' }
  ];

  return (
    <div className="space-y-6">
       <motion.div 
         initial={{ opacity: 0, scale: 0.95 }}
         whileInView={{ opacity: 1, scale: 1 }}
         className="glass-panel p-8 rounded-[48px] border-white/10 relative overflow-hidden bg-gradient-to-br from-maroon-600/10 via-black to-maroon-400/5 shadow-2xl"
       >
          <div className="absolute -right-20 -top-20 opacity-5">
             <Scale size={240} className="text-maroon-400/40 rotate-12" />
          </div>
          
          <div className="relative z-10 space-y-6">
             <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-maroon-400/60 uppercase tracking-[0.4em] font-rounded">Filosofi & Visi</span>
                <h2 className="text-4xl font-black font-display italic tracking-tighter leading-none">
                  Lexara <span className="text-white/40">Altar</span> <span className="text-maroon-500">Keadilan</span>
                </h2>
             </div>

             <div className="space-y-4">
                <div className="flex gap-4">
                   <div className="w-1 h-auto bg-maroon-500 rounded-full shrink-0" />
                   <p className="text-sm font-medium font-body leading-relaxed text-white/60">
                      Berasal dari <span className="text-white italic">"Lex"</span> (Hukum) dan <span className="text-white italic">"Ara"</span> (Altar). Lexara adalah tempat suci digital di mana kedaulatan hukum diperjuangkan secara kolektif.
                   </p>
                </div>
                
                <div className="p-6 bg-white/[0.03] border border-white/5 rounded-[32px] backdrop-blur-xl">
                   <h3 className="text-[11px] font-black font-rounded text-maroon-400 uppercase tracking-widest mb-3">Visi Indonesia Emas 2045</h3>
                   <p className="text-base font-black font-display text-white italic leading-tight tracking-tight">
                     "Menjadi pilar kedaulatan hukum digital yang independen, transparan, and adil demi tercapainya kejayaan Indonesia di satu abad kemerdekaan."
                   </p>
                </div>
             </div>
          </div>
       </motion.div>

       <div className="grid grid-cols-1 gap-4">
          {missions.map((m, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ delay: i * 0.1 }}
               className="glass-panel p-5 rounded-[32px] border-white/5 flex gap-5 items-center hover:bg-white/5 transition-colors group"
             >
                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${m.color} border border-white/5 shadow-xl group-hover:scale-110 transition-transform`}>
                   <m.icon size={24} />
                </div>
                <div className="flex flex-col">
                   <span className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-0.5">Misi {i + 1}</span>
                   <h4 className="text-white font-black font-display text-lg tracking-tight italic leading-none mb-1">{m.title}</h4>
                   <p className="text-[10px] font-medium text-white/40 tracking-wide">{m.desc}</p>
                </div>
                <ChevronRight size={18} className="ml-auto text-white/10 group-hover:text-white/40 transition-colors" />
             </motion.div>
          ))}
       </div>
    </div>
  );
}
