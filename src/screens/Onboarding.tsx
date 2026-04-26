import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Landmark, Users, MessageSquare, Scale, X, ArrowRight } from 'lucide-react';

interface OnboardingProps {
  onFinish: () => void;
}

const slides = [
  {
    id: 1,
    title: 'Selamat Datang',
    subtitle: 'Platform hukum pertama di Indonesia yang menghubungkan masyarakat langsung dengan proses legislasi secara real-time, transparan, dan terenkripsi.',
    bg: 'https://th.bing.com/th/id/OIP.uPuva6X9ohVZyNc-8vg-DQHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    Illustration: () => (
      <div className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
        {/* Core Glowing Aura */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute w-40 h-40 bg-maroon-400/40 blur-[50px] rounded-full" 
        />
        
        {/* Main Floating Glass Sphere (DPR / Law) */}
        <motion.div 
          animate={{ y: [-8, 8, -8], rotateX: [5, -5, 5] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="relative z-10 w-32 h-32 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-2xl border border-white/20 rounded-full flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(255,255,255,0.1)]"
        >
          {/* Inner ring */}
          <div className="absolute inset-0 rounded-full border border-white/5 mix-blend-overlay" style={{ transform: 'scale(0.85)' }} />
          <Landmark size={48} className="text-gold-400 drop-shadow-[0_0_15px_rgba(241,196,15,0.6)] relative z-10" strokeWidth={1.5} />
          
          {/* Particle stream escaping */}
          <motion.div 
            className="absolute top-1/2 left-1/2 w-[1px] h-32 bg-gradient-to-t from-gold-400 to-transparent"
            style={{ transformOrigin: 'bottom' }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          />
        </motion.div>

        {/* Orbit Rings mimicking Blockchain / Network */}
        {[...Array.from({ length: 3 })].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-white/10 flex items-center justify-center"
            style={{ 
              width: 170 + i * 50, 
              height: 170 + i * 50,
              borderStyle: i === 1 ? 'dashed' : 'solid'
            }}
            animate={i % 2 === 0 ? { rotate: [0, 360] } : { rotate: [360, 0] }}
            transition={{ repeat: Infinity, duration: 25 + i * 5, ease: "linear" }}
          >
            {/* Satellites */}
            {i === 2 && (
              <div className="absolute top-0 w-3 h-3 bg-red-400 rounded-full shadow-[0_0_15px_var(--color-red-400)] -translate-y-1/2" />
            )}
            {i === 0 && (
              <div className="absolute right-0 w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg translate-x-1/2">
                 <Users size={14} className="text-gold-400" />
              </div>
            )}
            {i === 1 && (
               <div className="absolute left-0 w-10 h-10 rounded-full bg-maroon-500/80 backdrop-blur-md flex items-center justify-center border border-maroon-300 shadow-[0_0_20px_rgba(185,28,28,0.5)] -translate-x-1/2">
                 <Scale size={18} className="text-white" />
               </div>
            )}
          </motion.div>
        ))}
      </div>
    )
  },
  {
    id: 2,
    title: 'Pantau Perjalanan Setiap Undang-Undang',
    subtitle: 'Dari meja DPR hingga Lembaran Negara — platform ini membuatmu tahu persis di mana posisi setiap RUU yang mempengaruhi hidupmu, kapan saja.',
    bg: 'https://images.unsplash.com/photo-1507679622778-81710e3eb797?q=80&w=1080&auto=format&fit=crop',
    Illustration: () => (
      <div className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
         {/* Background Glow */}
         <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute w-56 h-56 bg-maroon-500/30 blur-[60px] rounded-full"
         />

         <div className="relative w-full max-w-[280px] h-64 flex flex-col items-center justify-between z-10 py-4">
            
            {/* The Path connecting nodes */}
            <div className="absolute top-8 bottom-8 left-1/2 w-1 -translate-x-1/2 bg-white/10 rounded-full">
               {/* Animated Progress Line */}
               <motion.div 
                 animate={{ height: ['0%', '100%'] }}
                 transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", repeatDelay: 1 }}
                 className="w-full bg-gradient-to-b from-maroon-300 via-red-400 to-gold-400 rounded-full shadow-[0_0_15px_rgba(241,196,15,0.6)] origin-top"
               />
               
               {/* Moving Document Particle */}
               <motion.div
                 animate={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                 transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", repeatDelay: 1 }}
                 className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl border border-white/30 flex items-center justify-center shadow-xl"
               >
                 <div className="w-5 h-6 bg-white/80 rounded-sm rounded-tr-xl flex flex-col gap-1 p-1">
                   <div className="w-full h-0.5 bg-maroon-600/50 rounded-full" />
                   <div className="w-2/3 h-0.5 bg-maroon-600/50 rounded-full" />
                 </div>
               </motion.div>
            </div>

            {/* Checkpoint Nodes */}
            {[
              { label: 'DPR RI', color: 'border-maroon-300', glow: '#b91c1c' },
              { label: 'Presiden', color: 'border-red-400', glow: '#f87171' },
              { label: 'Sah', color: 'border-gold-400', glow: '#f1c40f' }
            ].map((node, i) => (
               <div key={i} className="relative z-20 flex items-center justify-center w-full">
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1], boxShadow: [`0 0 0px ${node.glow}`, `0 0 20px ${node.glow}`, `0 0 0px ${node.glow}`] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 1.3 }}
                    className={`w-14 h-14 bg-black/40 backdrop-blur-xl rounded-full border-2 ${node.color} flex items-center justify-center shadow-lg`}
                  >
                    <div className="text-[10px] font-bold font-display text-white tracking-wider text-center">{node.label}</div>
                  </motion.div>

                  {/* Ripple rings */}
                  <motion.div 
                    animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 1.3 }}
                    className={`absolute w-14 h-14 rounded-full border ${node.color} opacity-0 pointer-events-none`}
                  />
               </div>
            ))}
         </div>
      </div>
    )
  },
  {
    id: 3,
    title: 'Berikan Suaramu untuk Setiap RUU',
    subtitle: 'Ikut polling, diskusi per-pasal, dan upvote aspirasi. Suaramu terekam di blockchain — tidak bisa dihapus, tidak bisa dimanipulasi.',
    bg: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=1080&auto=format&fit=crop',
    Illustration: () => (
      <div className="relative w-full h-full flex items-center justify-center">
        {[...Array.from({length: 6})].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -20, 0], 
              x: [0, (i%2===0?-10:10), 0] 
            }}
            transition={{ repeat: Infinity, duration: 3 + i, ease: 'easeInOut' }}
            className="absolute backdrop-blur-md bg-white/5 border border-white/20 shadow-lg rounded-full flex items-center justify-center"
            style={{
              width: i===0 ? '120px' : '50px',
              height: i===0 ? '120px' : '50px',
              top: i===0 ? '50%' : `${30 + i * 10}%`,
              left: i===0 ? '50%' : `${20 + i * 15}%`,
              transform: 'translate(-50%, -50%)',
              zIndex: i===0 ? 10 : 1
            }}
          >
            {i===0 ? (
              <div className="flex flex-col items-center">
                <Users size={32} className="text-gold-400 mb-1" />
                <span className="text-[10px] font-bold text-center leading-tight font-display tracking-widest text-gold-100">SUARA<br/>RAKYAT</span>
              </div>
            ) : (
              <Users size={20} className="text-white/40" />
            )}
          </motion.div>
        ))}
      </div>
    )
  },
  {
    id: 4,
    title: 'Konsultasi Hukum Aman & Anonim',
    subtitle: 'Terhubung langsung dengan praktisi hukum dan LBH terpercaya. Identitasmu terlindungi. Pertanyaanmu dijawab. Hakmu terjaga.',
    bg: 'https://images.unsplash.com/photo-1505664159854-fc98a0026e6c?q=80&w=1080&auto=format&fit=crop',
    Illustration: () => (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative w-40 h-64 bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-3 flex flex-col gap-3 shadow-[0_0_30px_rgba(185,28,28,0.2)]">
          <div className="w-16 h-1 bg-white/20 rounded-full mx-auto" />
          <motion.div animate={{ opacity: [0, 1] }} transition={{ delay: 0.5 }} className="bg-maroon-400/80 rounded-2xl p-2 rounded-tl-none self-start w-24"><div className="h-2 bg-white/50 rounded w-full mb-1"/><div className="h-2 bg-white/50 rounded w-2/3"/></motion.div>
          <motion.div animate={{ opacity: [0, 1] }} transition={{ delay: 1 }} className="bg-white/20 rounded-2xl p-2 rounded-tr-none self-end w-24"><div className="h-2 bg-white/50 rounded w-full mb-1"/><div className="h-2 bg-white/50 rounded w-3/4"/></motion.div>
          
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -right-6 top-10 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-maroon-300/50 shadow-xl"
          >
            <Scale size={20} className="text-maroon-200" />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="absolute -left-6 bottom-16 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-gold-400/50 shadow-xl"
          >
            <MessageSquare size={18} className="text-gold-400" />
          </motion.div>
        </div>
      </div>
    )
  },
  {
    id: 5,
    title: 'Keadilan Dimulai dari Sini',
    subtitle: 'Bergabunglah dengan ratusan ribu warga yang sudah aktif mengawasi, belajar, dan berpartisipasi dalam demokrasi hukum Indonesia.',
    bg: 'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?q=80&w=1080&auto=format&fit=crop',
    Illustration: () => (
      <div className="relative w-full h-full flex items-center justify-center perspective-[1200px]">
        {/* Deep glowing core */}
        <motion.div 
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute w-48 h-48 bg-gradient-to-tr from-gold-500/40 to-maroon-500/40 blur-[40px] rounded-full"
        />

        {/* Central Holographic Component */}
        <motion.div 
          animate={{ y: [-15, 10, -15] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="relative z-20 flex items-center justify-center"
        >
           {/* Rotating Glass Diamond */}
           <motion.div 
             animate={{ rotateZ: [0, 360] }}
             transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
             className="absolute bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/20 shadow-[0_0_30px_rgba(241,196,15,0.2)]"
             style={{ width: '130px', height: '130px' }}
           />
           
           {/* The Scale inside the Core */}
           <motion.div 
             animate={{ rotateY: [0, 360] }}
             transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
             className="relative z-30 w-24 h-24 flex items-center justify-center bg-gradient-to-b from-gold-400/10 to-transparent border border-gold-400/40 rounded-full shadow-[inset_0_0_20px_rgba(241,196,15,0.4)] backdrop-blur-xl"
           >
             <Scale size={42} className="text-gold-400 drop-shadow-[0_0_20px_rgba(241,196,15,1)]" strokeWidth={1.5} />
           </motion.div>
        </motion.div>

        {/* 3D Orbiting Rings */}
        <motion.div 
           animate={{ rotateX: [70, 70], rotateZ: [0, 360] }}
           transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
           className="absolute w-64 h-64 border-[2px] border-dashed border-white/20 rounded-full overflow-hidden"
        />
        <motion.div 
           animate={{ rotateX: [75, 75], rotateZ: [360, 0] }}
           transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
           className="absolute w-80 h-80 border border-gold-500/20 rounded-full flex items-center justify-between"
        >
           <div className="w-3 h-3 bg-gold-400 rounded-full shadow-[0_0_15px_#f1c40f]" />
           <div className="w-2 h-2 bg-maroon-400 rounded-full shadow-[0_0_15px_#f1c40f]" />
        </motion.div>

        {/* Upward Floating Light Energy (Replacing Confetti) */}
        {[...Array.from({length: 20})].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: 200, x: (i - 10) * 12, opacity: 0, scale: Math.random() * 0.5 + 0.5 }}
            animate={{ 
              y: -150, 
              opacity: [0, 1, 0],
              x: (i - 10) * 12 + (Math.random() * 60 - 30) // slight swaying
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 2.5 + Math.random() * 3, 
              delay: Math.random() * 3 
            }}
            className="absolute w-1 h-6 rounded-full bg-gradient-to-t from-gold-400 to-transparent shadow-[0_0_8px_#f1c40f]"
          />
        ))}
      </div>
    )
  }
];

export default function Onboarding({ onFinish }: OnboardingProps) {
  const [current, setCurrent] = useState(0);

  const handleNext = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      onFinish();
    }
  };

  const skip = () => onFinish();

  return (
    <div className="absolute inset-0 flex flex-col z-40 bg-black overflow-hidden hide-scrollbar">
      
      {/* Blended Background Image tailored to the Blood Red Theme */}
      <AnimatePresence mode="wait">
        <motion.div
           key={current}
           initial={{ opacity: 0 }}
           animate={{ opacity: 0.5 }}
           exit={{ opacity: 0 }}
           transition={{ duration: 0.8 }}
           className="absolute inset-0 z-0 mix-blend-screen pointer-events-none"
           style={{
             backgroundImage: `url(${slides[current].bg})`,
             backgroundSize: 'cover',
             backgroundPosition: 'center',
             filter: 'contrast(1.2) grayscale(0.2) sepia(0.5) hue-rotate(340deg) brightness(0.7)'
           }}
        />
      </AnimatePresence>

      {/* Gradient Overlay for Red Dominance */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[var(--color-maroon-600)]/40 via-[var(--color-maroon-500)]/50 to-black/90 pointer-events-none" />

      {/* Modern iOS 26 Skip Button */}
      <button 
         onClick={skip} 
         className="absolute top-12 right-6 z-50 text-white/50 text-xs font-bold px-4 py-2 rounded-full font-rounded bg-black/20 backdrop-blur-xl border border-white/10 shadow-lg hover:bg-white/10 hover:text-white transition-all flex items-center justify-center uppercase tracking-widest"
      >
        Lewati
      </button>

      {/* Illustration Area */}
      <div className="flex-1 relative overflow-hidden h-[50%] z-10 pt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {slides[current].Illustration()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modern iOS 26 Glass Card for Content */}
      <div className="h-[50%] flex flex-col justify-end pb-8 px-5 z-20 relative">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col justify-between max-h-[350px] relative overflow-hidden">
           {/* Inner glow highlight */}
           <div className="absolute inset-0 rounded-[32px] border border-white/5 pointer-events-none mix-blend-overlay" />
           <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

           <AnimatePresence mode="wait">
             <motion.div
               key={current}
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -15 }}
               transition={{ duration: 0.4, ease: "easeOut" }}
               className="flex flex-col gap-3 flex-1 overflow-y-auto hide-scrollbar"
             >
               <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-white/70 mt-2">
                 {slides[current].title}
               </h2>
               <p className="text-white/70 text-xs sm:text-[13px] leading-relaxed font-body pb-2">
                 {slides[current].subtitle}
               </p>
             </motion.div>
           </AnimatePresence>

           <div className="flex items-center justify-between pt-4 mt-auto border-t border-white/5">
             <div className="flex items-center gap-2">
               {slides.map((_, i) => (
                 <motion.div
                   key={i}
                   className="h-1.5 rounded-full"
                   animate={{
                     width: current === i ? 28 : 8,
                     backgroundColor: current === i ? 'var(--color-gold-400)' : 'rgba(255,255,255,0.15)'
                   }}
                   transition={{ duration: 0.4, ease: "easeInOut" }}
                 />
               ))}
             </div>

             <motion.button
               whileTap={{ scale: 0.95 }}
               onClick={handleNext}
               className={`flex items-center justify-center p-4 rounded-full transition-all shadow-[0_0_20px_rgba(0,0,0,0.3)] ${
                 current === slides.length - 1 
                 ? 'bg-gradient-to-br from-maroon-300 to-maroon-500 text-white shadow-[0_0_20px_rgba(185,28,28,0.4)] border border-maroon-200/50 w-[140px] ml-4' 
                 : 'bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 w-14'
               }`}
             >
               {current === slides.length - 1 ? (
                 <span className="font-bold font-rounded tracking-wide w-full text-center text-sm">Mulai</span>
               ) : (
                 <ArrowRight size={20} strokeWidth={2.5} />
               )}
             </motion.button>
           </div>
        </div>
      </div>
    </div>
  );
}
