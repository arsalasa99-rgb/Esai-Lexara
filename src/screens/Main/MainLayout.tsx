import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, Layers, Users, BookOpen, UserCircle, 
  Bell, Search
} from 'lucide-react';
import HomeScreen from './Home';
import LegislasiScreen from './Legislasi';
import PartisipasiScreen from './Partisipasi';
import EdukasiScreen from './Edukasi';
import BantuanScreen from './Bantuan';
import { NotificationCenter } from './components/MainLayout/NotificationCenter';
import { SearchOverlay } from './components/MainLayout/SearchOverlay';

const tabs = [
  { id: 'home', icon: HomeIcon, label: 'Beranda' },
  { id: 'legislasi', icon: Layers, label: 'Legislasi' },
  { id: 'partisipasi', icon: Users, label: 'Partisipasi' },
  { id: 'edukasi', icon: BookOpen, label: 'Edukasi' },
  { id: 'bantuan', icon: UserCircle, label: 'Bantuan' },
];

export default function MainLayout() {
  const [activeTab, setActiveTab] = useState('home');
  const [isVisible, setIsVisible] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingRuuId, setPendingRuuId] = useState<string | null>(null);
  const lastScrollY = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const currentScrollY = e.currentTarget.scrollTop;
    
    // Show if scrolling up or at the very top
    if (currentScrollY < lastScrollY.current || currentScrollY < 50) {
      setIsVisible(true);
    } 
    // Hide if scrolling down and passed a threshold
    else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
      setIsVisible(false);
    }
    
    lastScrollY.current = currentScrollY;
  };

  const navigateToRuu = (id: string) => {
    setPendingRuuId(id);
    setActiveTab('legislasi');
  };

  return (
    <div className="absolute inset-0 flex flex-col z-40 bg-transparent overflow-hidden">

      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className={`flex-1 overflow-y-auto overflow-x-hidden hide-scrollbar relative pb-[100px]`}
      >
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home" 
              initial={{ opacity: 0, scale: 0.98 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.98 }} 
              transition={{ duration: 0.4, ease: "easeOut" }} 
              className="min-h-full"
            >
              <HomeScreen 
                setActiveTab={setActiveTab} 
                onSearchClick={() => setShowSearch(true)} 
                onNavigateRuu={navigateToRuu}
              />
            </motion.div>
          )}
          {activeTab === 'legislasi' && (
            <motion.div key="legislasi" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="min-h-full">
              <LegislasiScreen initialRuuId={pendingRuuId} onClearPending={() => setPendingRuuId(null)} />
            </motion.div>
          )}
          {activeTab === 'partisipasi' && <motion.div key="partisipasi" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="min-h-full"><PartisipasiScreen /></motion.div>}
          {activeTab === 'edukasi' && <motion.div key="edukasi" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="min-h-full"><EdukasiScreen /></motion.div>}
          {activeTab === 'bantuan' && <motion.div key="bantuan" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="min-h-full"><BantuanScreen /></motion.div>}
        </AnimatePresence>
      </div>

      {/* Overlays */}
      <AnimatePresence>
        {showNotifications && (
          <NotificationCenter onClose={() => setShowNotifications(false)} />
        )}
        {showSearch && (
          <SearchOverlay onClose={() => setShowSearch(false)} query={searchQuery} setQuery={setSearchQuery} />
        )}
      </AnimatePresence>

      {/* Interactive Bottom Navigation */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <motion.div 
          className="w-full max-w-md mx-6 glass-panel py-3 px-2 flex justify-around items-center border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-3xl pointer-events-auto"
          animate={{ y: isVisible ? 0 : 120, opacity: isVisible ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative flex flex-col items-center gap-1 w-16"
            >
              <div className="relative">
                <Icon 
                  size={24} 
                  strokeWidth={isActive ? 2.5 : 2}
                  className={`transition-colors duration-300 ${isActive ? 'text-gold-400' : 'text-white/40'}`} 
                />
                {isActive && (
                  <motion.div 
                    layoutId="navGlow"
                    className="absolute inset-0 bg-gold-400 blur-md opacity-40 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </div>
              <span className={`text-[9px] font-bold font-rounded tracking-tight transition-colors duration-300 ${isActive ? 'text-gold-400' : 'text-white/40'}`}>
                {tab.label}
              </span>
              {isActive && (
                <motion.div 
                  layoutId="navIndicator"
                  className="absolute -bottom-2 w-1 h-1 rounded-full bg-gold-400"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </motion.div>
     </div>
    </div>
  );
}
