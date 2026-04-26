import React from 'react';
import { motion } from 'motion/react';
import { Student, SubjectScore } from '../types';

interface DashboardViewProps {
  student: Student;
  scores: SubjectScore[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({ student, scores }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-32 space-y-6"
    >
      <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-secondary/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-on-surface">{student.name}</h1>
          <div className="flex flex-wrap gap-2">
            <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-medium">รหัส: {student.studentCode}</span>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">ชั้น {student.gradeLevel.split(' ').pop()}</span>
            <span className="bg-tertiary/20 text-tertiary px-3 py-1 rounded-full text-xs font-medium">ภาคเรียนที่ 1/2566</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-primary font-medium">
          <span className="material-symbols-outlined text-sm">calendar_today</span>
          <span className="text-sm">อัปเดตล่าสุด: 24 ต.ค. 2566</span>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-primary rounded-2xl p-6 text-white shadow-lg relative overflow-hidden flex flex-col justify-between aspect-video md:aspect-auto">
          <div className="z-10">
            <p className="text-sm opacity-90">เกรดเฉลี่ยรวม</p>
            <h2 className="text-4xl font-bold mt-2">{student.gpax}</h2>
          </div>
          <div className="z-10 flex items-center gap-1 bg-white/20 w-fit px-3 py-1 rounded-full">
            <span className="material-symbols-outlined text-sm">trending_up</span>
            <span className="text-xs font-medium">+0.12 จากเทอมก่อน</span>
          </div>
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        </div>

        <div className="bg-secondary rounded-2xl p-6 text-white shadow-lg relative overflow-hidden flex flex-col justify-between aspect-video md:aspect-auto">
          <div className="z-10">
            <p className="text-sm opacity-90">จำนวนวิชาที่ผ่าน</p>
            <h2 className="text-4xl font-bold mt-2">12/14</h2>
          </div>
          <div className="z-10 w-full bg-white/20 h-2 rounded-full mt-4">
            <div className="bg-white h-full rounded-full" style={{ width: '85%' }}></div>
          </div>
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
        </div>

        <div className="bg-white rounded-2xl p-6 border-2 border-dashed border-primary/20 flex flex-col justify-between aspect-video md:aspect-auto">
          <div>
            <div className="flex items-center gap-2 text-error">
              <span className="material-symbols-outlined">warning</span>
              <p className="text-sm">วิชาที่ต้องปรับปรุง</p>
            </div>
            <h2 className="text-4xl font-bold mt-2 text-on-surface">2 <span className="text-lg">วิชา</span></h2>
          </div>
          <button className="w-full py-2 bg-primary/10 text-primary rounded-xl text-sm font-bold hover:bg-primary/20 transition-colors">
            ดูรายละเอียด
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-on-surface">คะแนนรายวิชาล่าสุด</h3>
          <button className="text-primary text-sm font-bold hover:underline">ดูทั้งหมด</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scores.map((subject) => (
            <div key={subject.id} className="bg-white p-4 rounded-xl shadow-sm border border-secondary-container/10 flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">{subject.icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">{subject.name}</h4>
                  <p className="text-xs text-on-surface-variant">รหัสวิชา {subject.code}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-primary">{subject.รวม}/100</p>
                <p className={`text-xs font-bold ${subject.grade === 'รอดำเนินการ' ? 'text-outline' : 'text-secondary'}`}>เกรด {subject.grade}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary-container/20 rounded-2xl p-8 text-center space-y-4">
        <span className="material-symbols-outlined text-4xl text-secondary material-symbols-fill opacity-50">format_quote</span>
        <p className="text-lg font-bold text-secondary italic leading-relaxed">"การเรียนรู้ไม่มีวันสิ้นสุด ทุกความพยายามมีค่าเสมอ"</p>
        <p className="text-sm text-secondary/80">สู้ๆ นะกัญญาพัชร! อีกนิดเดียวจะจบเทอมแล้ว</p>
      </section>
    </motion.div>
  );
};
