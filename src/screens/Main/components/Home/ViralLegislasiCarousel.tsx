import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

export function ViralLegislasiCarousel({ onNavigateRuu }: { onNavigateRuu: (id: string) => void }) {
  const news = [
    { id: 'p-2', title: "Kawal RUU Ketenagakerjaan Terbaru", tag: "HEADLINE", time: "2 Jam Lalu", image: "https://images.unsplash.com/photo-1521791136064-7986c2923216?q=80&w=400&auto=format&fit=crop", color: "text-red-500 border-red-500/20" },
    { id: 'p-1', title: "Draft RUU PPRT Akhirnya Masuk Prolegnas", tag: "VIRAL", time: "3 Jam Lalu", image: "https://images.unsplash.com/photo-1589391000000-7561941baf7fb?q=80&w=400&auto=format&fit=crop", color: "text-maroon-400 border-maroon-400/20" },
    { id: 'p-3', title: "Polemik RUU Perampasan Aset di DPR", tag: "TRENDING", time: "5 Jam Lalu", image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop", color: "text-blue-400 border-blue-400/20" },
    { id: 'p-5', title: "RUU Pelindungan Data Pribadi: Sanksi Administratif Baru", tag: "VIRAL", time: "1 Hari Lalu", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=400&auto=format&fit=crop", color: "text-maroon-400 border-maroon-400/20" },
    { id: 'p-6', title: "Kawal RUU Penyiaran: Fokus pada Kebebasan Pers", tag: "HEADLINE", time: "1 Hari Lalu", image: "https://images.unsplash.com/photo-1495024472717-390391efc4ad?q=80&w=400&auto=format&fit=crop", color: "text-red-500 border-red-500/20" },
  ];

  return (
    <div className="w-full overflow-x-auto hide-scrollbar flex gap-4 px-6 snap-x">
      {news.map((item) => (
        <motion.div 
          key={item.id}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigateRuu(item.id)}
          className="min-w-[260px] group cursor-pointer snap-center"
        >
          <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden mb-3 shadow-xl border border-white/5">
            <img src={item.image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className={`px-3 py-1 bg-black/60 backdrop-blur-xl rounded-full text-[8px] font-black tracking-widest uppercase border ${item.color}`}>
                {item.tag}
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-left">
              <h4 className="text-white font-black font-display text-sm leading-tight line-clamp-2 italic">
                {item.title}
              </h4>
            </div>
          </div>
          <div className="px-2 flex items-center justify-between text-[8px] font-black text-white/20 uppercase tracking-[0.2em] font-rounded">
            <div className="flex items-center gap-2">
              <Clock size={10} className="text-maroon-400/50" />
              <span>{item.time}</span>
            </div>
            <span>LIHAT RINCIAN</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
