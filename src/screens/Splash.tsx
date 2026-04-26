import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scale, Book, Landmark, Shield, Gavel, FileText } from 'lucide-react';

interface SplashProps {
  onFinish: () => void;
}

const floatingIcons = [
  { Icon: Scale, x: 20, y: 15, delay: 0, duration: 8, size: 32, opacity: 0.35, color: 'text-gold-400' },
  { Icon: Book, x: 80, y: 20, delay: 1, duration: 7, size: 40, opacity: 0.4, color: 'text-maroon-300' },
  { Icon: Landmark, x: 15, y: 80, delay: 2, duration: 9, size: 48, opacity: 0.25, color: 'text-gold-400' },
  { Icon: Shield, x: 85, y: 75, delay: 0.5, duration: 6, size: 36, opacity: 0.4, color: 'text-maroon-300' },
  { Icon: Gavel, x: 50, y: 10, delay: 1.5, duration: 8, size: 28, opacity: 0.3, color: 'text-gold-400' },
  { Icon: FileText, x: 50, y: 85, delay: 2.5, duration: 7, size: 32, opacity: 0.35, color: 'text-maroon-300' },
  { Icon: Scale, x: 10, y: 50, delay: 1.2, duration: 9, size: 40, opacity: 0.25, color: 'text-maroon-300' },
  { Icon: Gavel, x: 90, y: 50, delay: 0.8, duration: 8, size: 36, opacity: 0.3, color: 'text-gold-400' },
];

export default function Splash({ onFinish }: SplashProps) {
  const [phase, setPhase] = useState<'dark' | 'draw' | 'text' | 'loading' | 'bloom'>('dark');
  const [loadingText, setLoadingText] = useState('Mensinkronisasi Data...');
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('draw'), 500),
      setTimeout(() => setPhase('text'), 1500),
      setTimeout(() => setPhase('loading'), 2800),
      setTimeout(() => setPhase('bloom'), 4500),
      setTimeout(() => onFinish(), 5500)
    ];

    const loadTexts = [
      { t: 2800, text: 'Memuat modul legislasi...' },
      { t: 3300, text: 'Mengenkripsi saluran komunikasi...' },
      { t: 3800, text: 'Otentikasi ProLexNas aktif...' },
      { t: 4200, text: 'Sistem siap.' },
    ];

    loadTexts.forEach(lt => {
      setTimeout(() => setLoadingText(lt.text), lt.t);
    });

    return () => timers.forEach(clearTimeout);
  }, [onFinish]);

  const letterVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.8 },
    visible: { y: 0, opacity: 1, scale: 1, transition: { type: 'spring', damping: 10, mass: 0.5 } }
  };

  return (
    <motion.div 
      className="absolute inset-0 z-50 flex flex-col items-center justify-center p-6 bg-black overflow-hidden"
      initial={{ opacity: 1 }}
      animate={phase === 'bloom' ? { opacity: 0, scale: 1.2, filter: 'brightness(3) blur(10px)' } : { opacity: 1, filter: 'brightness(1) blur(0px)' }}
      transition={{ duration: 1, ease: "easeInOut" }}
      style={{
        background: 'linear-gradient(135deg, var(--color-navy) 0%, var(--color-maroon-600) 50%, var(--color-midnight) 100%)'
      }}
    >
      {/* Floating Background Icons */}
      <AnimatePresence>
        {phase !== 'bloom' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
          >
            {floatingIcons.map((item, i) => (
              <motion.div
                key={i}
                className={`absolute ${item.color}`}
                style={{
                  top: `${item.y}%`,
                  left: `${item.x}%`,
                  opacity: item.opacity,
                  filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.1))'
                }}
                initial={{ y: 20, rotate: -20 }}
                animate={{ 
                  y: [-20, 20, -20],
                  x: [-10, 10, -10],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  repeat: Infinity,
                  duration: item.duration,
                  delay: item.delay,
                  ease: "easeInOut"
                }}
              >
                <item.Icon size={item.size} strokeWidth={1} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute top-4 right-4 text-[10px] text-white/40 tracking-wider font-mono">powered by katanya arsa ganteng</div>

      {/* Main Logo Container */}
      <div className="relative flex flex-col items-center justify-center mb-10 z-10">
        
        {/* Glow behind Logo */}
        <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gold-400/20 blur-[50px] rounded-full pointer-events-none"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={phase !== 'dark' ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{ duration: 2 }}
        />

        {/* The Animated Logo Entry */}
        <AnimatePresence>
          {(phase === 'draw' || phase === 'text' || phase === 'loading' || phase === 'bloom') && (
            <motion.div
              initial={{ scale: 0, rotate: -90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ type: "spring", damping: 15, mass: 1, stiffness: 100 }}
              className="relative z-10 w-40 h-40 flex items-center justify-center mb-6"
            >
              {/* Image from user (lexara-logo.png). If not found, fall back to animated SVG */}
              {!logoError ? (
                <img 
                   src="/lexara-logo.png" 
                   alt="LEXARA Logo" 
                   className="w-full h-full object-contain filter drop-shadow-[0_0_20px_rgba(241,196,15,0.6)]"
                   onError={() => setLogoError(true)}
                />
              ) : (
                <motion.svg width="120" height="120" viewBox="0 0 100 100" fill="none" className="drop-shadow-[0_0_15px_rgba(241,196,15,0.8)]">
                  {/* Custom Geometric Scales Fallback */}
                  <motion.path d="M50 10 L50 85" stroke="var(--color-gold-400)" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
                  <motion.path d="M20 30 L80 30" stroke="var(--color-gold-400)" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.2 }} />
                  
                  {/* Scale Pans */}
                  <motion.path d="M20 30 L10 60 L30 60 Z" stroke="var(--color-gold-400)" strokeWidth="2" strokeLinejoin="round" fill="rgba(241,196,15,0.2)" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1 }} />
                  <motion.path d="M80 30 L70 60 L90 60 Z" stroke="var(--color-gold-400)" strokeWidth="2" strokeLinejoin="round" fill="rgba(241,196,15,0.2)" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1.2 }} />
                  
                  {/* Geometric Cubes Nodes */}
                  <motion.rect x="42" y="5" width="16" height="16" transform="rotate(45 50 13)" fill="none" stroke="var(--color-gold-400)" strokeWidth="2" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.5 }} />
                  <motion.rect x="42" y="77" width="16" height="16" transform="rotate(45 50 85)" fill="none" stroke="var(--color-gold-400)" strokeWidth="2" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.6 }} />
                  <motion.rect x="12" y="22" width="16" height="16" transform="rotate(45 20 30)" fill="none" stroke="var(--color-gold-400)" strokeWidth="2" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.7 }} />
                  <motion.rect x="72" y="22" width="16" height="16" transform="rotate(45 80 30)" fill="none" stroke="var(--color-gold-400)" strokeWidth="2" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.8 }} />
                </motion.svg>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Text Section / Tagline */}
        <div className="flex flex-col items-center justify-center min-h-[80px]">
          {(phase === 'text' || phase === 'loading' || phase === 'bloom') && (
            <motion.div 
              className="flex text-5xl font-black tracking-widest bg-clip-text text-transparent mb-3 font-display"
              style={{ backgroundImage: 'linear-gradient(90deg, #f1c40f, #ff7eb3, #a252ff)' }}
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.08 } }
              }}
            >
              {!logoError ? null : ['L','E','X','A','R','A'].map((l, i) => (
                <motion.span key={i} variants={letterVariants} className="filter drop-shadow-[0_0_10px_rgba(241,196,15,0.4)] hover:scale-110 transition-transform cursor-default">{l}</motion.span>
              ))}
            </motion.div>
          )}

          {(phase === 'text' || phase === 'loading' || phase === 'bloom') && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col items-center"
            >
               <span className="text-sm text-gold-400 font-bold tracking-widest font-display text-center drop-shadow-[0_0_8px_rgba(241,196,15,0.5)]">
                 LEXARA: Vox Populi, Lex Certa
               </span>
               <span className="text-[10px] text-white/60 tracking-wider font-light font-body mt-1">
                 (Suara Rakyat, Kepastian Hukum)
               </span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Loading Animation */}
      <div className="absolute bottom-16 flex flex-col items-center h-20 w-full px-12">
        {(phase === 'loading' || phase === 'bloom') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center w-full max-w-[250px]"
          >
            {/* Glowing Loading Bar */}
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-4 relative shadow-[0_0_15px_rgba(241,196,15,0.2)]">
               <motion.div 
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                  className="h-full bg-gradient-to-r from-gold-400 via-white to-gold-400"
               />
               <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '200%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent"
               />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={loadingText}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-[10px] font-mono text-gold-400/80 tracking-wide"
              >
                {loadingText}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <motion.div 
        className="absolute bottom-6 text-[9px] text-white/30 uppercase tracking-[0.2em] font-rounded flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={phase !== 'dark' ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_5px_#10b981]"></span>
        Blockchain ProLexNas Connected
      </motion.div>
    </motion.div>
  );
}
