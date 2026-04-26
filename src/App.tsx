import React, { useState } from 'react';
import { TopBar, BottomNav } from './components/Navigation';
import { DashboardView } from './components/DashboardView';
import { ScoresView } from './components/ScoresView';
import { AnnouncementsView } from './components/AnnouncementsView';
import { ProfileView } from './components/ProfileView';
import { LoginView } from './components/LoginView';
import { mockStudent, mockScores, mockAnnouncements } from './mockData';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isLoggedIn) {
    return <LoginView onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-surface">
      <TopBar imageUrl={mockStudent.avatarUrl} />
      
      <main className="max-w-[1200px] mx-auto px-6 py-8">
        {activeTab === 'dashboard' && (
          <DashboardView student={mockStudent} scores={mockScores} />
        )}
        {activeTab === 'scores' && (
          <ScoresView scores={mockScores} />
        )}
        {activeTab === 'announcements' && (
          <AnnouncementsView announcements={mockAnnouncements} />
        )}
        {activeTab === 'profile' && (
          <ProfileView student={mockStudent} />
        )}
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

