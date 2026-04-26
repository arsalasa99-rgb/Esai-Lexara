import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, ShieldAlert } from 'lucide-react';
import { SuaraRakyat } from './components/Partisipasi/SuaraRakyat';
import { LaporAduan } from './components/Partisipasi/LaporAduan';
import { IslandHeader } from './components/IslandHeader';

export default function PartisipasiScreen() {
  const [tab, setTab] = useState<'suara'|'lapor'>('suara');

  return (
    <div className="flex flex-col h-full relative overflow-hidden bg-red-950 text-white font-body pt-28 pb-20 max-w-md mx-auto">
      <IslandHeader title="Partisipasi" icon={Users} color="text-red-500" />
      <div className="absolute inset-0 bg-gradient-to-br from-red-800 via-red-900 to-red-950 -z-10" />
      <div className="absolute top-[-20%] left-[-10%] w-[120%] h-[50%] bg-white/5 blur-[120px] rounded-full mix-blend-screen pointer-events-none -z-10" />

      <div className="px-6 mb-6 shrink-0 z-20 relative">
        <div className="flex p-1 bg-white/10 backdrop-blur-xl rounded-[24px] relative border border-white/20 shadow-2xl">
          <motion.div 
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-[20px] shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            animate={{ left: tab === 'suara' ? '4px' : 'calc(50%)' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          />
          <button 
            className={`flex-1 py-3.5 text-[11px] font-black font-rounded z-10 transition-colors flex items-center justify-center gap-2 ${tab === 'suara' ? 'text-red-950' : 'text-white/80'}`} 
            onClick={() => setTab('suara')}
          >
            <Users size={16} /> SUARA RAKYAT
          </button>
          <button 
            className={`flex-1 py-3.5 text-[11px] font-black font-rounded z-10 transition-colors flex items-center justify-center gap-2 ${tab === 'lapor' ? 'text-red-950' : 'text-white/80'}`} 
            onClick={() => setTab('lapor')}
          >
            <ShieldAlert size={16} /> LAPOR PELANGGARAN
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-32 hide-scrollbar">
        <AnimatePresence mode="wait">
          {tab === 'suara' && (
            <motion.div key="suara" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="h-full">
              <SuaraRakyat />
            </motion.div>
          )}
          {tab === 'lapor' && (
            <motion.div key="lapor" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full">
              <LaporAduan />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
