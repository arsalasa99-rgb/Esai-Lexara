import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronLeft, X, EyeOff, MapPin, Clock, Upload, AlertTriangle } from 'lucide-react';
import { Search } from './Search';

export function LaporWizard({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [anonim, setAnonim] = useState(true);

  if (step === 5) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-emerald-900/40 to-black">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 mb-8 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
           <Check size={48} />
        </motion.div>
        <h2 className="text-3xl font-black font-display mb-4">Laporan Diterima</h2>
        <p className="text-white/60 mb-8">Tiket laporan Anda <strong>#LX-2026-908</strong> telah diteruskan ke instansi terkait. Kami akan terus memantau perkembangannya.</p>
        <div className="w-full bg-white/5 rounded-[24px] p-6 text-left mb-8 border border-white/5">
           <h3 className="text-xs font-black uppercase text-white/50 mb-4">Estimasi Tindak Lanjut</h3>
           <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-[11px] before:w-[2px] before:bg-white/10">
              <div className="flex gap-4 relative z-10">
                 <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center"><Check size={12} className="text-white"/></div>
                 <div>
                   <p className="font-bold text-sm">Verifikasi Dokumen</p>
                   <p className="text-xs text-white/40">Hari ini</p>
                 </div>
              </div>
              <div className="flex gap-4 relative z-10 opacity-50">
                 <div className="w-6 h-6 rounded-full bg-white/20" />
                 <div>
                   <p className="font-bold text-sm">Investigasi Lapangan</p>
                   <p className="text-xs text-white/40">Estimasi 3 - 7 Hari</p>
                 </div>
              </div>
           </div>
        </div>
        <button onClick={onClose} className="w-full py-5 rounded-[20px] bg-white text-black font-black uppercase tracking-widest text-xs">Kembali ke Beranda</button>
      </div>
    )
  }

  return (
    <div className="min-h-full flex flex-col pt-12 pb-24 px-6 relative z-10 w-full max-w-lg mx-auto">
       <div className="flex items-center justify-between gap-4 mb-4">
         <div className="flex-1">
           <div className="flex gap-1 pr-6">
             {[1,2,3,4].map(i => (
               <div key={i} className={`h-1.5 flex-1 rounded-full ${step >= i ? 'bg-white' : 'bg-white/20'}`} />
             ))}
           </div>
           <p className="text-[10px] font-black uppercase tracking-widest text-white/60 mt-2">Langkah {step} dari 4</p>
         </div>
         <button 
           onClick={() => step > 1 ? setStep(s => s - 1) : onClose()} 
           className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
           aria-label="Kembali"
         >
           {step > 1 ? <ChevronLeft size={20} /> : <X size={20} />}
         </button>
       </div>

       {step === 1 && (
         <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} className="space-y-6">
            <h2 className="text-3xl font-black font-display leading-tight mb-2">Kategori <br/><span className="text-red-500">Pelanggaran</span></h2>
            <div className="grid grid-cols-1 gap-4">
               {['Pelayanan Publik Buruk', 'Korupsi / Pungli', 'Pelanggaran UU Ketenagakerjaan', 'Pelanggaran UU Lingkungan', 'Diskriminasi', 'Lainnya'].map(cat => (
                 <button key={cat} onClick={() => setStep(2)} className="p-5 text-left rounded-[24px] bg-white/5 border border-white/5 active:bg-white/10 flex justify-between items-center group transition-colors">
                    <span className="font-bold">{cat}</span>
                    <ChevronLeft size={20} className="text-white/20 group-hover:text-white rotate-180" />
                 </button>
               ))}
            </div>
         </motion.div>
       )}

       {step === 2 && (
         <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} className="space-y-6">
            <h2 className="text-3xl font-black font-display leading-tight mb-2">Detail <br/><span className="text-red-500">Kejadian</span></h2>
            
            <div className="space-y-4">
               <div className="relative">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                 <input placeholder="Cari UU / Pasal terkait..." className="w-full bg-white/5 border border-white/10 rounded-[20px] py-4 pl-12 pr-4 outline-none focus:border-red-500" />
               </div>
               <input placeholder="Instansi / Pihak yang dilaporkan" className="w-full bg-white/5 border border-white/10 rounded-[20px] p-4 outline-none focus:border-red-500" />
               <div className="flex gap-4">
                 <button className="flex-1 py-4 bg-white/5 border border-white/10 rounded-[20px] flex items-center justify-center gap-2 text-white/60"><MapPin size={18}/> Lokasi Kejadian</button>
                 <button className="flex-1 py-4 bg-white/5 border border-white/10 rounded-[20px] flex items-center justify-center gap-2 text-white/60"><Clock size={18}/> Tanggal</button>
               </div>
               <textarea placeholder="Ceritakan kronologi kejadian secara detail..." className="w-full bg-white/5 border border-white/10 rounded-[24px] p-4 outline-none focus:border-red-500 min-h-[140px] resize-none" />
               <button className="w-full py-8 border-2 border-dashed border-white/20 bg-white/[0.02] rounded-[24px] flex flex-col items-center justify-center gap-2 text-white/50">
                  <Upload size={24} />
                  <span className="text-xs font-bold">Upload Bukti Foto/Dokumen</span>
               </button>
            </div>
            
            <button onClick={() => setStep(3)} className="w-full py-5 rounded-[20px] bg-red-600 text-white font-black uppercase tracking-widest text-xs mt-8">Lanjut ke Identitas</button>
         </motion.div>
       )}

       {step === 3 && (
         <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} className="space-y-6">
            <h2 className="text-3xl font-black font-display leading-tight mb-2">Identitas <br/><span className="text-red-500">Pelapor</span></h2>
            
            <div className="p-6 rounded-[28px] bg-white/5 border border-white/10 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-6 opacity-10"><EyeOff size={100} /></div>
               <div className="relative z-10 flex flex-col gap-6">
                 <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold">Laporkan Secara Anonim</h3>
                      <p className="text-xs text-white/40 mt-1">Identitas Anda dirahasiakan 100%.</p>
                    </div>
                    <div onClick={() => setAnonim(!anonim)} className={`w-14 h-8 rounded-full p-1 cursor-pointer transition-colors ${anonim ? 'bg-red-500' : 'bg-white/20'}`}>
                       <motion.div layout className="w-6 h-6 bg-white rounded-full shadow-md" style={{ x: anonim ? 24 : 0 }} />
                    </div>
                 </div>
               </div>
            </div>

            <AnimatePresence>
               {!anonim && (
                 <motion.div initial={{opacity:0, height:0}} animate={{opacity:1, height:'auto'}} exit={{opacity:0, height:0}} className="space-y-4 flex flex-col overflow-hidden">
                    <input placeholder="Nama Lengkap sesuai KTP" className="w-full bg-white/5 border border-white/10 rounded-[20px] p-4 outline-none focus:border-red-500 mt-4" />
                    <input placeholder="Nomor Telepon / WhatsApp" className="w-full bg-white/5 border border-white/10 rounded-[20px] p-4 outline-none focus:border-red-500" />
                    <input placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-[20px] p-4 outline-none focus:border-red-500" />
                 </motion.div>
               )}
            </AnimatePresence>
            
            <div className="mt-8 flex gap-4">
              <AlertTriangle className="text-amber-500 flex-shrink-0" size={24} />
              <p className="text-[10px] text-white/40 leading-relaxed font-bold">Lexara tidak menyimpan data identitas Anda di server lokal dan menggunakan enkripsi end-to-end. Jika diteruskan ke instansi, data disesuaikan dengan protokol perlindungan saksi.</p>
            </div>

            <button onClick={() => setStep(4)} className="w-full py-5 rounded-[20px] bg-red-600 text-white font-black uppercase tracking-widest text-xs mt-8">Review Laporan</button>
         </motion.div>
       )}

       {step === 4 && (
         <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} className="space-y-6">
            <h2 className="text-3xl font-black font-display leading-tight mb-2">Review &<br/><span className="text-red-500">Kirim</span></h2>
            
            <div className="bg-white/5 border border-white/10 rounded-[28px] p-6 space-y-4">
               <div>
                 <span className="text-[10px] uppercase tracking-widest text-white/40 font-black">Kategori</span>
                 <p className="font-bold text-sm">Pelanggaran UU Ketenagakerjaan</p>
               </div>
               <div className="w-full h-px bg-white/10" />
               <div>
                 <span className="text-[10px] uppercase tracking-widest text-white/40 font-black">Identitas</span>
                 <p className="font-bold text-sm">{anonim ? 'Anonim (Dilindungi)' : 'Asral Asa'}</p>
               </div>
               <div className="w-full h-px bg-white/10" />
               <p className="text-xs text-white/60 leading-relaxed line-clamp-3">
                 Telah terjadi penolakan pemberian hak cuti melahirkan selama 6 bulan kepada saudari X di instansi PT. Y sesuai dengan UU KIA terbaru. Pihak HR bersikeras...
               </p>
            </div>

            <div className="space-y-3">
               <h3 className="font-bold text-sm">Teruskan Laporan Ke:</h3>
               <label className="flex items-center gap-4 p-4 rounded-[20px] border border-white/10 bg-white/[0.02]">
                  <input type="checkbox" defaultChecked className="w-5 h-5 accent-red-500" />
                  <span className="font-bold text-sm">LAPOR! Pemerintah</span>
               </label>
               <label className="flex items-center gap-4 p-4 rounded-[20px] border border-white/10 bg-white/[0.02]">
                  <input type="checkbox" className="w-5 h-5 accent-red-500" />
                  <span className="font-bold text-sm">Ombudsman RI</span>
               </label>
               <label className="flex items-center gap-4 p-4 rounded-[20px] border border-white/10 bg-white/[0.02]">
                  <input type="checkbox" className="w-5 h-5 accent-red-500" />
                  <span className="font-bold text-sm">Komnas HAM</span>
               </label>
            </div>

            <button onClick={() => setStep(5)} className="w-full py-5 rounded-[20px] bg-white text-red-950 font-black uppercase tracking-widest text-xs mt-8 shadow-xl">Kirim Laporan Resmi</button>
         </motion.div>
       )}
    </div>
  );
}
