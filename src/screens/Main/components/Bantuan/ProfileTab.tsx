import { motion } from 'motion/react';
import { Edit3, MapPin, Bookmark, FileText, ChevronRight, Bell, Shield, Globe, LogOut } from 'lucide-react';
import { SettingItem } from './SettingItem';

export function ProfileTab() {
  return (
    <>
      <div className="glass-panel p-6 rounded-[32px] border-white/10 text-center relative overflow-hidden bg-gradient-to-b from-blue-900/20 to-black shadow-lg">
         <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="absolute top-5 right-5 w-8 h-8 glass-panel rounded-full flex items-center justify-center border-white/20 hover:bg-white/10 transition-colors z-10"><Edit3 size={14} className="text-white/70"/></motion.button>
         <div className="w-24 h-24 rounded-full border-4 border-white/10 mx-auto mb-4 p-[2px] relative cursor-pointer group">
            <div className="absolute inset-0 rounded-full border border-blue-500/50 group-hover:animate-ping opacity-0 group-hover:opacity-100 transition-all" />
            <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=Budi" alt="Budi" className="w-full h-full rounded-full border border-white/10 bg-blue-900/50 object-cover" />
         </div>
         <h2 className="font-black text-xl leading-tight mb-2 font-display">M. Zivana AR Salasa</h2>
         <div className="flex justify-center gap-2 mb-6">
            <span className="px-3 py-1 rounded-full text-[10px] font-black bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase tracking-widest">Warga Umum</span>
            <span className="px-3 py-1 rounded-full text-[10px] font-black bg-white/10 text-white/70 border border-white/10 uppercase tracking-widest flex items-center gap-1"><MapPin size={10}/> Jawa Barat</span>
         </div>
         
         <div className="flex gap-2 justify-center">
            <div className="glass-panel flex-1 py-3 rounded-[20px] flex flex-col items-center border-white/5 bg-white/5">
               <span className="text-lg font-black text-white font-mono">12</span>
               <span className="text-[8px] text-white/50 uppercase tracking-widest font-bold mt-1">RUU Dipantau</span>
            </div>
            <div className="glass-panel flex-1 py-3 rounded-[20px] flex flex-col items-center border-red-500/20 bg-red-500/10 shadow-[inset_0_0_15px_rgba(220,38,38,0.1)]">
               <span className="text-lg font-black text-red-500 font-mono">8</span>
               <span className="text-[8px] text-red-400/80 uppercase tracking-widest font-bold mt-1">Suara Diberikan</span>
            </div>
            <div className="glass-panel flex-1 py-3 rounded-[20px] flex flex-col items-center border-white/5 bg-white/5">
               <span className="text-lg font-black text-white font-mono">3</span>
               <span className="text-[8px] text-white/50 uppercase tracking-widest font-bold mt-1">Konsultasi</span>
            </div>
         </div>
      </div>

      <div className="space-y-6 pt-2">
         <div>
            <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
               <h3 className="text-xs font-black uppercase tracking-widest text-white/40">Isu yang Kamu Ikuti</h3>
               <button className="text-[10px] text-blue-400 font-black">Edit</button>
            </div>
            <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-6 px-6 pb-2">
               {['Pendidikan', 'Infrastruktur', 'Kesehatan', 'Digital'].map(tag => (
                  <span key={tag} className="whitespace-nowrap px-3 py-1.5 glass-panel rounded-full text-[10px] font-bold border-white/10 bg-white/5 text-white/80">{tag}</span>
               ))}
            </div>
         </div>

         <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-4 border-b border-white/10 pb-2">Riwayat Aktivitas</h3>
            <div className="relative pl-4 border-l-2 border-white/10 space-y-5">
               <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
                  <div className="text-[9px] font-mono text-white/40 mb-1 leading-none">Hari Ini, 10:45 AM</div>
                  <div className="text-sm font-bold text-white/90">Voting Selesai</div>
                  <div className="text-xs text-white/50 mt-0.5">RUU Perampasan Aset (Tolak)</div>
               </div>
               <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                  <div className="text-[9px] font-mono text-white/40 mb-1 leading-none">Kemarin</div>
                  <div className="text-sm font-bold text-white/90">Konsultasi Law Talk</div>
                  <div className="text-xs text-white/50 mt-0.5">Bersama Nadia Sastika, S.H.</div>
               </div>
               <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-white/20" />
                  <div className="text-[9px] font-mono text-white/40 mb-1 leading-none">23 Sep 2025</div>
                  <div className="text-sm font-bold text-white/90">Membaca Artikel</div>
                  <div className="text-xs text-white/50 mt-0.5">Panduan Membeli Tanah Agar Tidak Tertipu</div>
               </div>
            </div>
         </div>

         <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-4 border-b border-white/10 pb-2">Bookmark & Tersimpan</h3>
            <div className="flex flex-col gap-3">
               <div className="glass-panel p-3 rounded-xl border-white/10 flex items-center justify-between group cursor-pointer hover:bg-white/5">
                  <div className="flex items-center gap-3">
                     <Bookmark className="text-gold-400 shrink-0" size={16}/>
                     <span className="text-xs font-body text-white/90 truncate max-w-[200px]">Putusan MK No. 91/PUU-XVIII/2020</span>
                  </div>
                  <ChevronRight size={14} className="text-white/30" />
               </div>
               <div className="glass-panel p-3 rounded-xl border-white/10 flex items-center justify-between group cursor-pointer hover:bg-white/5">
                  <div className="flex items-center gap-3">
                     <FileText className="text-blue-400 shrink-0" size={16}/>
                     <span className="text-xs font-body text-white/90 truncate max-w-[200px]">Hak Pekerja Kontrak (PKWT)</span>
                  </div>
                  <ChevronRight size={14} className="text-white/30" />
               </div>
            </div>
         </div>

         <div className="glass-panel rounded-[24px] border-white/10 overflow-hidden divide-y divide-white/5 mt-4">
            <SettingItem icon={Bell} title="Notifikasi & Alerts" />
            <SettingItem icon={Shield} title="Privasi & Keamanan" />
            <SettingItem icon={Globe} title="Bahasa / Language" />
            <SettingItem icon={FileText} title="Tentang LEXARA" />
            <motion.button whileHover={{ paddingLeft: '1.25rem' }} className="w-full p-4 flex items-center justify-between hover:bg-red-500/10 transition-all text-left group">
               <div className="flex items-center gap-3"><LogOut size={16} className="text-red-400"/> <span className="text-xs font-black uppercase tracking-widest text-red-400 font-rounded">Keluar</span></div>
            </motion.button>
         </div>
      </div>
    </>
  );
}
