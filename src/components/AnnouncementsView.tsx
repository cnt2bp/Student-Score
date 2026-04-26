import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Announcement } from '../types';

interface AnnouncementsViewProps {
  announcements: Announcement[];
}

export const AnnouncementsView: React.FC<AnnouncementsViewProps> = ({ announcements }) => {
  const [filter, setFilter] = useState('ทั้งหมด');
  const categories = ['ทั้งหมด', 'สอบกลางภาค', 'งานค้างส่ง', 'กิจกรรม'];

  const filteredAnnouncements = announcements.filter(
    (a) => filter === 'ทั้งหมด' || a.category === filter
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="pb-32 space-y-6"
    >
      <section className="space-y-1">
        <h1 className="text-2xl font-bold text-primary">ประกาศล่าสุด</h1>
        <p className="text-body-md text-on-surface-variant">ติดตามข่าวสารและการบ้านจากคุณครูได้ที่นี่</p>
      </section>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm transition-all whitespace-nowrap active:scale-95 ${
              filter === cat
                ? 'bg-primary text-white shadow-sm'
                : 'bg-secondary/10 text-secondary hover:bg-secondary/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAnnouncements.map((ann) => (
          <AnnouncementCard key={ann.id} announcement={ann} />
        ))}
        
        <div className="bg-secondary/5 p-6 rounded-xl border border-secondary/20 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-secondary">help</span>
          </div>
          <h3 className="text-lg font-bold text-secondary">มีข้อสงสัย?</h3>
          <p className="text-sm text-on-surface-variant">หากมีคำถามเกี่ยวกับประกาศ สามารถส่งข้อความถามคุณครูได้โดยตรง</p>
          <button className="text-secondary underline text-sm">ส่งข้อความหาครูที่ปรึกษา</button>
        </div>
      </div>
    </motion.div>
  );
};

const AnnouncementCard: React.FC<{ announcement: Announcement }> = ({ announcement: ann }) => (
  <div className={`bg-white p-6 rounded-xl shadow-sm border-l-4 overflow-hidden flex flex-col gap-3 group transition-all hover:shadow-md ${ann.type === 'midterm' ? 'border-primary md:col-span-2' : ann.type === 'pending' ? 'border-secondary' : ann.type === 'activity' ? 'border-secondary md:col-span-2 p-0' : 'border-primary'}`}>
    {ann.bannerUrl && (
      <div className="h-40 w-full relative">
        <img src={ann.bannerUrl} alt="Banner" className="w-full h-full object-cover" />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-2 text-secondary">
          <span className="material-symbols-outlined text-sm material-symbols-fill">campaign</span>
          <span className="text-xs font-bold">{ann.category}</span>
        </div>
      </div>
    )}

    <div className={ann.bannerUrl ? 'p-6 space-y-2' : ''}>
      <div className="flex justify-between items-start">
        {!ann.bannerUrl && (
          <div className={`flex items-center gap-2 ${ann.type === 'midterm' || ann.type === 'extra' ? 'text-primary' : 'text-secondary'}`}>
            <span className="material-symbols-outlined material-symbols-fill">
              {ann.type === 'midterm' ? 'event_note' : ann.type === 'pending' ? 'pending_actions' : 'school'}
            </span>
            <span className="text-xs font-bold">{ann.category}</span>
          </div>
        )}
        <span className="text-xs text-outline">{ann.timestamp}</span>
      </div>

      <h2 className="text-lg font-bold text-on-surface">{ann.title}</h2>
      {ann.content && (
        <p className="text-sm text-on-surface-variant leading-relaxed">{ann.content}</p>
      )}

      {ann.attachment && (
        <div className="mt-2 p-3 bg-primary/5 rounded-lg border border-dashed border-primary/20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined">picture_as_pdf</span>
            <span className="text-sm">{ann.attachment}</span>
          </div>
          <button className="text-primary font-bold text-sm">ดาวน์โหลด</button>
        </div>
      )}

      {ann.timeRange && (
        <div className="space-y-2 mt-2">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <span className="material-symbols-outlined text-sm">schedule</span>
            <span className="text-sm">{ann.timeRange}</span>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant">
            <span className="material-symbols-outlined text-sm">location_on</span>
            <span className="text-sm">{ann.location}</span>
          </div>
        </div>
      )}

      {ann.avatars && (
        <div className="mt-auto flex -space-x-2">
          {ann.avatars.map((av, i) => (
            <div key={i} className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold ${i % 2 === 0 ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'}`}>
              {av}
            </div>
          ))}
          <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] text-outline">+12</div>
        </div>
      )}

      {ann.type === 'extra' && (
        <button className="mt-4 w-full py-2 bg-primary text-white rounded-full text-sm hover:opacity-90 transition-opacity">
          ลงชื่อเข้าเรียน
        </button>
      )}

      {ann.type === 'activity' && (
        <div className="pt-4 flex justify-between items-center">
          <span className="text-secondary font-bold text-sm">ค่าใช้จ่าย: {ann.fee}</span>
          <button className="bg-secondary text-white px-8 py-2 rounded-full text-sm active:scale-95 transition-transform shadow-md">
            จองที่นั่ง
          </button>
        </div>
      )}
    </div>
  </div>
);
