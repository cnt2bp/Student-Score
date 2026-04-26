import React from 'react';
import { motion } from 'motion/react';

interface LoginViewProps {
  onLogin: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col items-center justify-center p-6 pb-20">
      <header className="w-full flex flex-col items-center mb-10 text-center">
        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-lg mb-6 overflow-hidden border-4 border-white transition-transform hover:scale-105 duration-300">
          <img src="https://yt3.googleusercontent.com/ytc/AIdro_kc8l2i5g-zbXx4EtCdqt_7yG44sVnEFrF2g4Ec2GVs-g=s900-c-k-c0x00ffffff-no-rj" alt="Logo" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-2xl font-bold text-primary mb-2 drop-shadow-sm">โรงเรียนเทศบาล 2 อนุบาลสาธิตเทศบาลเมืองบ้านไผ่</h1>
        <h2 className="text-lg text-secondary/80 font-medium tracking-wide">เข้าสู่ระบบตรวจสอบคะแนน</h2>
      </header>

      <motion.main
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <section className="bg-white rounded-[40px] p-10 shadow-xl shadow-secondary/5 border border-secondary/5 mb-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface-variant flex items-center gap-2 px-1">
                <span className="material-symbols-outlined text-[20px] text-primary">account_circle</span>
                รหัสนักเรียน
              </label>
              <input
                className="w-full h-14 px-5 bg-surface-container-low rounded-2xl border-none focus:ring-4 focus:ring-primary/20 transition-all text-lg placeholder:opacity-50"
                placeholder="กรอกรหัสนักเรียนของคุณ"
                type="text"
                defaultValue="65004321"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface-variant flex items-center gap-2 px-1">
                <span className="material-symbols-outlined text-[20px] text-primary">calendar_month</span>
                วันเดือนเกิด 4 หลัก
              </label>
              <input
                className="w-full h-14 px-5 bg-surface-container-low rounded-2xl border-none focus:ring-4 focus:ring-primary/20 transition-all text-lg placeholder:opacity-50"
                maxLength={4}
                placeholder="เช่น 2305"
                type="text"
                defaultValue="2305"
              />
              <p className="text-xs text-secondary/60 mt-1 pl-1 font-medium">
                ตัวอย่าง: 2305 (วันที่ 23 เดือน 5)
              </p>
            </div>

            <button
              onClick={onLogin}
              className="w-full h-16 bg-gradient-to-r from-primary to-secondary text-white text-xl font-bold rounded-2xl shadow-lg shadow-primary/30 active:scale-95 hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2 mt-4"
            >
              <span>เข้าสู่ระบบ</span>
              <span className="material-symbols-outlined">login</span>
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-lg font-bold text-primary flex items-center gap-2 px-2">
            <span className="material-symbols-outlined material-symbols-fill">campaign</span>
            ประกาศล่าสุด
          </h3>
          <div className="space-y-3">
            <div className="bg-primary/5 rounded-2xl p-5 border border-primary/10 flex items-start gap-4">
              <div className="bg-primary text-white p-3 rounded-xl">
                <span className="material-symbols-outlined">notifications_active</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-primary">ประกาศแจ้งกำหนดการสอบกลางภาค</h4>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">โปรดตรวจสอบตารางสอบผ่านทางหน้าเว็บไซต์ หรือแอปพลิเคชันได้ตั้งแต่วันนี้</p>
                <div className="flex items-center gap-2 mt-3 text-secondary opacity-60">
                  <span className="material-symbols-outlined text-[14px]">schedule</span>
                  <span className="text-[12px]">2 ชั่วโมงที่แล้ว</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </motion.main>

      <footer className="mt-auto pt-8 text-center">
        <p className="text-xs text-outline opacity-60 text-balance px-10">
          © {new Date().getFullYear()} Ban Phai Municipal 2 School. All Rights Reserved.
        </p>
      </footer>

      <button className="fixed bottom-6 right-6 w-14 h-14 bg-secondary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-secondary-container hover:text-on-secondary-container active:scale-90 transition-all z-20">
        <span className="material-symbols-outlined">help_outline</span>
      </button>
    </div>
  );
};
