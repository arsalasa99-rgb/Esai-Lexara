import { motion } from 'motion/react';
import { X, Clock, ChevronRight } from 'lucide-react';

export function NotificationCenter({ onClose }: { onClose: () => void }) {
  const notifications = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    user: ["Ahmad Rais", "Budi Santoso", "Citra Kirana", "Dedi Mulyadi", "Elaine"][i % 5],
    action: ["membalas komentar anda", "menyukai aksi anda", "mengajukan diskusi baru", "mengirim pesan pribadi", "menyematkan file baru"][i % 5],
    time: `${i + 1} menit yang lalu`,
    read: i > 3,
    avatar: `https://i.pravatar.cc/150?u=${i + 100}`
  }));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl flex justify-center items-end md:items-center sm:p-6"
    >
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="w-full max-w-md bg-[#111] border border-white/10 rounded-t-[40px] md:rounded-[40px] h-[80vh] flex flex-col overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="p-6 flex justify-between items-center border-b border-white/5">
          <div className="flex flex-col">
            <h2 className="text-2xl font-black font-display tracking-tight">Notifikasi</h2>
            <span className="text-[10px] uppercase font-black text-white/30 tracking-widest">Pusat Aktivitas</span>
          </div>
          <motion.button 
            whileHover={{ rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="w-10 h-10 rounded-full glass-panel flex items-center justify-center"
          >
            <X size={20} className="text-white/60" />
          </motion.button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3 hide-scrollbar">
          {notifications.map((n) => (
            <motion.div 
              key={n.id}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-3xl flex gap-4 items-center transition-all ${n.read ? 'bg-white/5' : 'bg-white/10 border border-gold-400/20 shadow-[0_4px_20px_rgba(241,196,15,0.05)]'}`}
            >
              <div className="relative">
                <img src={n.avatar} className="w-12 h-12 rounded-full border border-white/10" alt="Avatar" />
                {!n.read && <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-gold-500 rounded-full border-2 border-black" />}
              </div>
              <div className="flex-1 flex flex-col gap-0.5">
                <p className="text-sm font-body">
                  <span className="font-black text-white">{n.user}</span> <span className="text-white/60">{n.action}</span>
                </p>
                <div className="flex items-center gap-2 text-[10px] text-white/30 font-bold">
                  <Clock size={10} />
                  <span>{n.time}</span>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                <ChevronRight size={14} className="text-white/30" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
