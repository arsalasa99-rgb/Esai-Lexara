import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Leaf, GraduationCap, HeartPulse, Building2, Landmark, Check, ChevronRight, User, BookOpen, Shield, Globe, MapPin, Activity, Scale } from 'lucide-react';

const issues = [
  { id: 'ketenagakerjaan', label: 'Ketenagakerjaan', icon: Briefcase },
  { id: 'lingkungan', label: 'Lingkungan', icon: Leaf },
  { id: 'pendidikan', label: 'Pendidikan', icon: GraduationCap },
  { id: 'kesehatan', label: 'Kesehatan', icon: HeartPulse },
  { id: 'umkm', label: 'UMKM & Ekonomi', icon: Building2 },
  { id: 'korupsi', label: 'Antikorupsi', icon: Landmark },
  { id: 'perempuan', label: 'Hak Perempuan', icon: User },
  { id: 'agraria', label: 'Agraria', icon: MapPin },
  { id: 'anak', label: 'Hak Anak', icon: User },
  { id: 'teknologi', label: 'Tech & Data', icon: Globe },
  { id: 'perumahan', label: 'Perumahan', icon: Building2 },
  { id: 'pidana', label: 'Hukum Pidana', icon: Shield },
];

const roles = [
  { id: 'warga', label: 'Warga Umum', icon: User, desc: 'Ingin tahu hak-hak sipil & pengawasan.' },
  { id: 'mahasiswa', label: 'Mahasiswa Hukum', icon: BookOpen, desc: 'Penelitian dan diskusi pasal.' },
  { id: 'praktisi', label: 'Praktisi Hukum', icon: Briefcase, desc: 'Berbagi keahlian & update regulasi.' },
  { id: 'jurnalis', label: 'Jurnalis / Peneliti', icon: Globe, desc: 'Pemantauan data & tren legislasi.' },
];

const PROVINCES = [
  "Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau", "Jambi", "Sumatera Selatan", "Bangka Belitung", "Bengkulu", "Lampung",
  "DKI Jakarta", "Banten", "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", "Jawa Timur",
  "Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur",
  "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur", "Kalimantan Utara",
  "Sulawesi Utara", "Gorontalo", "Sulawesi Tengah", "Sulawesi Barat", "Sulawesi Selatan", "Sulawesi Tenggara",
  "Maluku", "Maluku Utara",
  "Papua", "Papua Barat", "Papua Selatan", "Papua Tengah", "Papua Pegunungan", "Papua Barat Daya"
];

export default function Personalize({ onFinish }: { onFinish: () => void }) {
  const [step, setStep] = useState(1);
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [selectedProvince, setSelectedProvince] = useState<string>('');

  const toggleIssue = (id: string) => {
    setSelectedIssues(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  useEffect(() => {
    if (step === 4) {
      const timer = setTimeout(() => {
        onFinish();
      }, 3500); // Wait 3.5 seconds for the simulation
      return () => clearTimeout(timer);
    }
  }, [step, onFinish]);

  if (step === 4) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center p-6 z-50 bg-[#020000] overflow-hidden">
        {/* iOS 26 Neural Core Genesis */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(156,27,34,0.3),transparent_70%)]" />
          <motion.div 
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[10%] border border-red-500/20 rounded-full blur-[2px]"
          />
          <motion.div 
            animate={{ 
              rotate: [360, 0],
              scale: [1.2, 0.8, 1.2],
              opacity: [0.1, 0.4, 0.1]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[15%] border-[2px] border-gold-500/20 rounded-full blur-[4px]"
          />
        </div>
        
        {/* Liquid Burst Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0, Math.random() * 2 + 1, 0],
              x: (Math.random() - 0.5) * 500,
              y: (Math.random() - 0.5) * 500,
            }}
            transition={{ 
              duration: 2 + Math.random() * 2, 
              repeat: Infinity,
              delay: Math.random() * 2
            }}
            className={`absolute w-2 h-2 rounded-full z-0 ${i % 2 === 0 ? 'bg-gold-400' : 'bg-red-500'} blur-[1px]`}
          />
        ))}
        
        {/* Liquid DNA Visualization */}
        <div className="relative z-10 flex flex-col items-center w-full max-w-sm">
          <div className="relative w-64 h-64 mb-16 flex items-center justify-center">
            {/* Supernova Pulsing Core */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
                boxShadow: [
                  '0 0 60px rgba(156,27,34,0.6)',
                  '0 0 120px rgba(241,196,15,0.8)',
                  '0 0 60px rgba(156,27,34,0.6)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-40 h-40 rounded-full bg-black/80 border-[3px] border-white/30 backdrop-blur-3xl flex items-center justify-center overflow-hidden relative"
            >
              <motion.div
                animate={{ rotateY: 360, rotateZ: [0, 15, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                <Scale size={64} className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
              </motion.div>
              
              {/* Dynamic Grid Overlay */}
              <motion.div 
                animate={{ rotate: 360, scale: [1, 1.5, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-50%] bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:12px_12px] opacity-20" 
              />
            </motion.div>

            {/* Orbiting Neural Rings Double */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ rotate: i % 2 === 0 ? 360 : -360, scale: [1, 1.05, 1] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-20%] border border-white/5 rounded-full"
                style={{ borderRadius: i % 2 === 0 ? '40% 60% 60% 40%' : '60% 40% 40% 60%' }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_15px_#fff]" />
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full text-center space-y-8"
          >
            <div className="space-y-2">
              <motion.h2 
                animate={{ textShadow: ['0 0 10px rgba(255,255,255,0.5)', '0 0 30px rgba(255,255,255,0.8)', '0 0 10px rgba(255,255,255,0.5)'] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-4xl font-black font-display tracking-[0.3em] text-white italic"
              >
                CITIZEN_SYNC
              </motion.h2>
              <p className="text-[10px] font-black font-rounded text-gold-400 tracking-[0.4em] uppercase">Hyper-Personalization Complete</p>
            </div>

            <div className="glass-panel border-white/20 rounded-[40px] p-6 space-y-5 bg-black/60 backdrop-blur-3xl shadow-[0_20px_50px_rgba(156,27,34,0.5)]">
              {['MAPPING_CULTURE', 'PREPARING_VOTING_ENGINE', 'INJECTING_LEGAL_DNA'].map((task, i) => (
                <div key={i} className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-white/40 tracking-widest uppercase">{task}</span>
                  <motion.span 
                    animate={{ opacity: [0.1, 1, 0.1] }}
                    transition={{ duration: 1.5, delay: i * 0.4, repeat: Infinity }}
                    className="text-emerald-400 font-bold"
                  >
                    SYNCING...
                  </motion.span>
                </div>
              ))}
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mt-6 relative shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 3.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-red-600 via-white to-gold-400 shadow-[0_0_20px_#f1c40f]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col pt-12 pb-6 z-40 bg-black overflow-hidden hide-scrollbar">
       {/* UI Redesign Background for Personalize - Maroon iOS 26 */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-maroon-600/40 via-maroon-500/30 to-black/90 pointer-events-none" />
      <motion.div 
        animate={{ filter: ['hue-rotate(0deg)', 'hue-rotate(15deg)', 'hue-rotate(0deg)'] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        className="absolute -top-32 -left-32 w-96 h-96 bg-red-600/30 blur-[100px] rounded-full z-0 pointer-events-none" 
      />
      <motion.div 
        animate={{ opacity: [0.3, 0.5, 0.3], y: [-20, 20, -20] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute bottom-0 right-[-10%] w-80 h-80 bg-gold-600/20 blur-[100px] rounded-full z-0 pointer-events-none" 
      />

      <div className="px-6 mb-6 relative z-10">
        <h1 className="text-xl font-bold mb-1 font-display">Halo! Mari sesuaikan preferensimu</h1>
        <p className="text-xs text-secondary font-body">Langkah {step} dari 3</p>
        <div className="flex gap-2 mt-4">
          {[1,2,3].map((s) => (
            <div key={s} className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden backdrop-blur-md">
              <motion.div 
                className="h-full bg-gradient-to-r from-red-500 to-gold-400" 
                initial={{ width: 0 }}
                animate={{ width: step >= s ? '100%' : '0%' }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 hide-scrollbar relative py-2 z-10">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-lg font-bold mb-4 font-display">Isu Hukum yang Kamu Pedulikan?</h2>
              <div className="grid grid-cols-2 gap-3 pb-8">
                {issues.map(issue => {
                  const isSelected = selectedIssues.includes(issue.id);
                  const Icon = issue.icon;
                  return (
                    <motion.button
                      key={issue.id}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleIssue(issue.id)}
                      className={`p-3 rounded-[20px] border flex flex-col gap-2 transition-all text-left backdrop-blur-lg ${
                        isSelected 
                        ? 'bg-gradient-to-br from-maroon-600/80 to-maroon-500/80 border-red-400/50 shadow-[0_0_15px_rgba(185,28,28,0.4)]' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-white/20 shadow-inner' : 'bg-white/5'}`}>
                          <Icon size={16} className={isSelected ? 'text-white' : 'text-white/60'} />
                        </div>
                        {isSelected && <Check size={14} className="mt-1 text-white" />}
                      </div>
                      <span className="text-xs font-bold font-rounded">{issue.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-lg font-bold mb-4 font-display">Provinsi & Kota Domisilimu?</h2>
              <div className="w-full h-40 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[24px] mb-6 flex items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(241,196,15,0.05)]">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
                <Globe size={64} className="text-gold-400/50 mix-blend-screen relative z-10" />
              </div>
              <div className="flex flex-col gap-4">
                <div className="bg-white/5 backdrop-blur-xl p-1 rounded-2xl border border-white/20 focus-within:border-gold-400/50 transition-colors shadow-lg group">
                   <select 
                      className={`w-full bg-transparent p-3 text-sm focus:outline-none appearance-none font-bold font-rounded ${selectedProvince ? 'text-white' : 'text-white/50'}`}
                      value={selectedProvince}
                      onChange={(e) => setSelectedProvince(e.target.value)}
                    >
                      <option className="bg-black text-white/50" value="" disabled>Pilih Provinsi (Seluruh Indonesia)</option>
                      {PROVINCES.map((prov) => (
                         <option key={prov} className="bg-black text-white" value={prov}>{prov}</option>
                      ))}
                   </select>
                </div>
                <div className={`bg-white/5 backdrop-blur-xl p-1 rounded-2xl border transition-colors shadow-lg ${selectedProvince ? 'border-white/20 focus-within:border-gold-400/50' : 'border-transparent opacity-50 pointer-events-none'}`}>
                   <select className="w-full bg-transparent p-3 text-sm focus:outline-none appearance-none font-bold font-rounded text-white/50">
                      <option className="bg-black">Pilih Kota/Kabupaten (Opsional)</option>
                      {selectedProvince && (
                         <>
                           <option className="bg-black text-white" value="kota">Kota/Kabupaten Utama di {selectedProvince}</option>
                           <option className="bg-black text-white" value="lain">Wilayah Lainnya...</option>
                         </>
                      )}
                   </select>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-lg font-bold mb-4 font-display">Apa Peran Kamu?</h2>
              <div className="flex flex-col gap-3">
                {roles.map(role => {
                  const isSelected = selectedRole === role.id;
                  const Icon = role.icon;
                  return (
                    <motion.button
                      key={role.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedRole(role.id)}
                      className={`p-4 rounded-[20px] border flex items-center gap-4 transition-all text-left backdrop-blur-xl ${
                        isSelected 
                        ? 'bg-gradient-to-r from-[#9c1b22]/40 to-yellow-500/20 border-yellow-400 shadow-[inset_0_0_20px_rgba(241,196,15,0.15)]' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div className={`p-3 rounded-[16px] ${isSelected ? 'bg-yellow-500/30 shadow-inner' : 'bg-white/5'}`}>
                         <Icon size={20} className={isSelected ? 'text-yellow-400' : 'text-white/60'} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold mb-0.5 font-rounded">{role.label}</div>
                        <div className="text-[10px] text-white/60 leading-tight font-body">{role.desc}</div>
                      </div>
                      {isSelected && <Check size={18} className="text-yellow-400" />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-6 pt-4 flex flex-col gap-3 z-20 w-full bg-gradient-to-t from-black via-black/80 to-transparent pb-6 relative">
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-maroon-500 to-red-600 font-bold tracking-wide shadow-[0_5px_15px_rgba(185,28,28,0.4)] border border-maroon-400/50 flex items-center justify-center gap-2 text-white font-rounded"
        >
          {step === 3 ? 'Kustomisasi Aplikasi' : 'Lanjut'} 
          <ChevronRight size={18} />
        </motion.button>
        <button onClick={() => { setStep(4); }} className="text-[11px] text-white/50 font-bold py-2 font-rounded hover:text-white/80 transition-colors">
          Lewati step ini
        </button>
      </div>
    </div>
  );
}
