import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, User } from 'lucide-react';
import { ConsultationTab } from './components/Bantuan/ConsultationTab';
import { ConsultantProfile } from './components/Bantuan/ConsultantProfile';
import { ChatScreen } from './components/Bantuan/ChatScreen';
import { ProfileTab } from './components/Bantuan/ProfileTab';
import { IslandHeader } from './components/IslandHeader';
import { ShieldAlert } from 'lucide-react';

export default function BantuanScreen() {
  const [tab, setTab] = useState<'konsultasi'|'profil'>('konsultasi');
  const [activeConsultant, setActiveConsultant] = useState<any>(null);
  const [chattingWith, setChattingWith] = useState<any>(null);

  if (chattingWith) return <ChatScreen consultant={chattingWith} onBack={() => setChattingWith(null)} />;
  if (activeConsultant) return <ConsultantProfile consultant={activeConsultant} onBack={() => setActiveConsultant(null)} onChat={() => setChattingWith(activeConsultant)} />;

  return (
    <div className="flex flex-col h-full pt-28 pb-20 relative z-10 w-full max-w-lg mx-auto">
      <IslandHeader title="Akun & Bantuan" icon={ShieldAlert} color="text-emerald-400" />
      <div className="px-6 mb-4 shrink-0 relative z-20">
        <div className="flex p-1 glass-panel rounded-full relative">
          <div className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white/10 rounded-full transition-all duration-300 pointer-events-none" style={{ left: tab === 'konsultasi' ? '4px' : 'calc(50%)' }} />
          <button className={`flex-1 py-1.5 text-xs font-bold font-rounded z-10 transition-colors flex items-center justify-center gap-1.5 ${tab === 'konsultasi' ? 'text-white' : 'text-white/50'}`} onClick={() => setTab('konsultasi')}><MessageSquare size={14}/> Law Talk</button>
          <button className={`flex-1 py-1.5 text-xs font-bold font-rounded z-10 transition-colors flex items-center justify-center gap-1.5 ${tab === 'profil' ? 'text-white' : 'text-white/50'}`} onClick={() => setTab('profil')}><User size={14}/> Profil</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24 hide-scrollbar">
        <AnimatePresence mode="wait">
          {tab === 'konsultasi' && (
            <motion.div key="konsultasi" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6">
              <ConsultationTab onSelect={setActiveConsultant} />
            </motion.div>
          )}

          {tab === 'profil' && (
            <motion.div key="profil" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col gap-6">
               <ProfileTab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
