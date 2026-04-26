import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function CitizenDashboard() {
  const slides = [
    {
      id: 1,
      title: "KAWAL LEGISLASI",
      subtitle: "Transparansi Hukum",
      desc: "Pantau dan berikan suara pada setiap RUU yang sedang dibahas. Jangan biarkan hukum disahkan tanpa persetujuan rakyat.",
      color: "from-red-950 via-red-900/40",
      accent: "text-red-400",
      image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      title: "VOX POPULI",
      subtitle: "Forum Suara Rakyat",
      desc: "Diskusikan isu-isu hukum terkini dan laporkan penyimpangan di sekitarmu secara rahasia untuk tindakan nyata.",
      color: "from-blue-950 via-blue-900/40",
      accent: "text-blue-400",
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80"
    },
    {
      id: 3,
      title: "PUSAT LITERASI",
      subtitle: "Edukasi & Putusan",
      desc: "Tingkatkan pemahamanmu melalui artikel interaktif dan pantau hasil uji materi di MK dan MA.",
      color: "from-gold-950 via-gold-900/40",
      accent: "text-gold-400",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80"
    },
    {
      id: 4,
      title: "LAW TALK AI",
      subtitle: "Bantuan Instan",
      desc: "Konsultasikan masalah hukum yang kamu hadapi. Akses bantuan dan wawasan hukum ada dalam genggamanmu.",
      color: "from-emerald-950 via-emerald-900/40",
      accent: "text-emerald-400",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative w-full h-[280px] rounded-[32px] overflow-hidden shadow-2xl glass-panel border border-white/10 group bg-black/60">
      <AnimatePresence mode="wait">
        <motion.div
           key={currentSlide}
           initial={{ opacity: 0, scale: 1.05 }}
           animate={{ opacity: 1, scale: 1 }}
           exit={{ opacity: 0, scale: 1.05 }}
           transition={{ duration: 0.8, ease: 'easeOut' }}
           className="absolute inset-0 flex flex-col justify-end p-6"
        >
           <motion.img 
              initial={{ scale: 1 }}
              animate={{ scale: 1.1 }}
              transition={{ duration: 10, ease: 'linear' }}
              src={slides[currentSlide].image} 
              alt={slides[currentSlide].title} 
              className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-40"
           />
           <div className={`absolute inset-0 bg-gradient-to-t ${slides[currentSlide].color} to-transparent opacity-80`} />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
           
           <div className="relative z-10">
             <motion.span 
               initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
               className={`text-[10px] font-black uppercase tracking-[0.4em] mb-1.5 block ${slides[currentSlide].accent}`}
             >
               {slides[currentSlide].subtitle}
             </motion.span>
             <motion.h2 
               initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
               className="text-2xl font-black font-display italic tracking-tight text-white mb-2 leading-[1.1] drop-shadow-lg"
             >
               {slides[currentSlide].title}
             </motion.h2>
             <motion.p 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
               className="text-[11px] text-white/80 leading-relaxed max-w-[95%] font-medium pb-2 drop-shadow-md"
             >
               {slides[currentSlide].desc}
             </motion.p>
           </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between z-10">
        <div className="flex gap-1.5">
          {slides.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 overflow-hidden relative ${idx === currentSlide ? 'w-6 bg-white/20' : 'w-1.5 bg-white/10 hover:bg-white/40'}`}
            >
              {idx === currentSlide && (
                <motion.div 
                  layoutId="slideIndicator"
                  className="absolute inset-0 bg-white"
                />
              )}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 text-[9px] font-black tracking-widest text-white/40 uppercase font-mono">
          <span className="text-white/80">{currentSlide + 1}</span> / {slides.length}
        </div>
      </div>
    </div>
  );
}
