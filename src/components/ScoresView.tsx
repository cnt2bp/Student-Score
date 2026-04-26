import React from 'react';
import { motion } from 'motion/react';
import { SubjectScore } from '../types';

interface ScoresViewProps {
  scores: SubjectScore[];
}

export const ScoresView: React.FC<ScoresViewProps> = ({ scores }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="pb-32 space-y-6"
    >
      <section className="bg-surface-container-lowest rounded-[24px] p-8 shadow-md shadow-secondary/5 border border-secondary/10 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div className="z-10 text-center md:text-left">
          <h1 className="text-xl font-bold text-on-surface mb-1">สรุปผลการเรียนรวม</h1>
          <p className="text-sm text-outline font-medium">ปีการศึกษา 2566 • เทอม 2</p>
          <div className="mt-4 flex items-center justify-center md:justify-start gap-2">
            <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold">อันดับที่ 5 ของห้อง</span>
            <span className="bg-tertiary/20 text-tertiary px-4 py-1.5 rounded-full text-xs font-bold">สถานะ: ปกติ</span>
          </div>
        </div>
        <div className="z-10 flex flex-col items-center justify-center bg-gradient-to-br from-primary to-primary-container text-white p-7 rounded-[32px] min-w-[150px] shadow-lg shadow-primary/20">
          <span className="text-xs font-bold opacity-90 uppercase tracking-tighter">GPA เฉลี่ย</span>
          <span className="text-4xl font-bold leading-none mt-1">3.85</span>
        </div>
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-secondary/5 rounded-full blur-3xl"></div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scores.map((subject) => (
          <article
            key={subject.id}
            className={`bg-white rounded-[28px] p-6 shadow-sm border border-secondary/5 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-low text-primary">
                  <span className="material-symbols-outlined">{subject.icon}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-on-surface">{subject.name}</h3>
                  <p className="text-sm text-outline font-medium">รหัสวิชา {subject.code}</p>
                </div>
              </div>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                เกรด {subject.grade}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <ScoreItem label="คะแนนเก็บ (30)" value={subject.เก็บ} />
              <ScoreItem label="กลางภาค (30)" value={subject.กลางภาค} />
              <ScoreItem label="ปลายภาค (40)" value={subject.ปลายภาค ?? '--'} isDimmed={subject.ปลายภาค === null} />
              <div className="p-3 rounded-2xl bg-primary/5 border border-primary/10 text-primary">
                <p className="text-xs font-bold opacity-70">รวม (100)</p>
                <p className="text-xl font-bold">{subject.รวม}{subject.grade === 'รอดำเนินการ' ? '*' : ''}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-auto">
              <div className={`flex items-center gap-2 ${subject.passed ? 'text-primary' : 'text-error'}`}>
                <span className="material-symbols-outlined text-sm font-bold">
                  {subject.passed ? 'check_circle' : 'pending'}
                </span>
                <span className="text-xs font-bold">{subject.passed ? 'ผ่านเกณฑ์' : subject.grade === 'รอดำเนินการ' ? 'ยังไม่ได้ส่งคะแนนปลายภาค' : 'ไม่ผ่านเกณฑ์'}</span>
              </div>
              <button className="text-secondary text-xs font-bold hover:underline">
                {subject.grade === 'รอดำเนินการ' ? 'ส่งงานเพิ่ม' : 'รายละเอียดคะแนน'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </motion.div>
  );
};

const ScoreItem = ({ label, value, isDimmed = false }: { label: string; value: string | number; isDimmed?: boolean }) => (
  <div className="bg-surface-container-low p-3 rounded-2xl">
    <p className="text-xs text-outline">{label}</p>
    <p className={`text-lg font-bold ${isDimmed ? 'opacity-30' : 'text-on-surface'}`}>{value}</p>
  </div>
);
