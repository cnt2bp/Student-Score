import React from 'react';
import { motion } from 'motion/react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'หน้าแรก', icon: 'home' },
    { id: 'scores', label: 'คะแนน', icon: 'grade' },
    { id: 'announcements', label: 'ประกาศ', icon: 'campaign' },
    { id: 'profile', label: 'โปรไฟล์', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white dark:bg-slate-900 border-t border-secondary-container/10 shadow-[0_-4px_12px_rgba(154,140,187,0.08)] rounded-t-[24px]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center justify-center px-4 py-1 transition-all duration-200 rounded-2xl ${
            activeTab === tab.id
              ? 'bg-primary/10 text-primary'
              : 'text-outline hover:bg-surface-container-low'
          }`}
        >
          <span className={`material-symbols-outlined ${activeTab === tab.id ? 'material-symbols-fill' : ''}`}>
            {tab.icon}
          </span>
          <span className="text-xs mt-0.5">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export const TopBar: React.FC<{ imageUrl?: string }> = ({ imageUrl }) => {
  return (
    <header className="bg-surface/80 backdrop-blur-md flex justify-between items-center w-full px-6 py-4 border-b border-secondary-container/10 shadow-sm sticky top-0 z-50">
      <div className="flex items-center gap-3">
        {imageUrl && (
          <div className="w-10 h-10 rounded-full overflow-hidden bg-secondary-container">
            <img src={imageUrl} alt="Profile" className="w-full h-full object-cover" />
          </div>
        )}
        <span className="text-2xl font-bold text-primary">ScoreCheck</span>
      </div>
      <button className="text-primary hover:bg-primary/5 transition-colors p-2 rounded-full active:scale-95 duration-150">
        <span className="material-symbols-outlined">notifications</span>
      </button>
    </header>
  );
};
