import React from 'react';
import { motion } from 'motion/react';
import { Student } from '../types';

interface ProfileViewProps {
  student: Student;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ student }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-32 space-y-8"
    >
      <section className="flex flex-col items-center">
        <div className="relative mb-4 group">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-md">
            <img src={student.avatarUrl} alt={student.name} className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-1 right-1 bg-primary p-2 rounded-full text-white shadow-lg active:scale-95 duration-150 cursor-pointer">
            <span className="material-symbols-outlined text-sm">edit</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-on-surface mb-1">{student.name}</h1>
        <p className="text-body-md text-outline">รหัสนักเรียน: {student.studentCode}</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-secondary/10 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined material-symbols-fill">school</span>
              ข้อมูลการเรียน
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-surface-container-low border border-secondary/5">
                <p className="text-xs text-outline font-bold uppercase tracking-wider mb-1">คณะ / สายการเรียน</p>
                <p className="text-body-lg text-on-surface font-medium">{student.major}</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low border border-secondary/5">
                <p className="text-xs text-outline font-bold uppercase tracking-wider mb-1">ระดับชั้น</p>
                <p className="text-body-lg text-on-surface font-medium">{student.gradeLevel}</p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex gap-2">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">GPAX: {student.gpax}</span>
            <span className="bg-tertiary/20 text-tertiary px-3 py-1 rounded-full text-sm font-bold">สถานะ: {student.status}</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-secondary/10">
          <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined material-symbols-fill">contact_mail</span>
            การติดต่อ
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div>
                <p className="text-xs text-outline font-bold">อีเมล</p>
                <p className="text-sm font-medium">{student.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">call</span>
              </div>
              <div>
                <p className="text-xs text-outline font-bold">เบอร์โทรศัพท์</p>
                <p className="text-sm font-medium">{student.phone}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-3 bg-surface-container-lowest rounded-2xl p-2 shadow-sm border border-secondary/10 overflow-hidden">
          <div className="divide-y divide-surface-container-low">
            <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-outline">lock_reset</span>
                <span className="text-body-lg font-medium">เปลี่ยนรหัสเข้าใช้งาน</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-outline">translate</span>
                <span className="text-body-lg font-medium">ภาษา (Language)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-outline font-bold">ไทย</span>
                <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">chevron_right</span>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-outline">description</span>
                <span className="text-body-lg font-medium">ข้อกำหนดและนโยบาย</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-error-container/20 transition-colors group">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-error">logout</span>
                <span className="text-body-lg text-error font-bold">ออกจากระบบ</span>
              </div>
              <span className="material-symbols-outlined text-error/50">exit_to_app</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
