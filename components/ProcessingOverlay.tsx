
import React, { useState, useEffect } from 'react';

const MESSAGES = [
  "วิเคราะห์โครงสร้างใบหน้า...",
  "ปรับแต่งพื้นผิวให้เนียนใสเป็นธรรมชาติ...",
  "ตัดเย็บสูทสีน้ำเงินคุณภาพพรีเมียม...",
  "จัดแสงไฟในสตูดิโอระดับโปร...",
  "กำลังเรนเดอร์ภาพความละเอียดสูง...",
  "ตรวจสอบความถูกต้อง 100%..."
];

const ProcessingOverlay: React.FC = () => {
  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % MESSAGES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-8 relative">
          <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
             <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
             </svg>
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-slate-800 mb-2">กำลังสร้างภาพของคุณ</h2>
        <p className="text-slate-500 font-medium animate-pulse">{MESSAGES[currentMessage]}</p>
        
        <div className="mt-12 space-y-4">
           <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
             <div className="h-full bg-blue-600 animate-[progress_15s_ease-in-out_infinite]"></div>
           </div>
           <p className="text-xs text-slate-400">ขั้นตอนนี้อาจใช้เวลาประมาณ 10-20 วินาที โปรดรอสักครู่</p>
        </div>
      </div>

      <style>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default ProcessingOverlay;
