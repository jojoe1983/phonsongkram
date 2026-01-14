
import React, { useState, useRef, useCallback } from 'react';
import Layout from './components/Layout';
import ProcessingOverlay from './components/ProcessingOverlay';
import { generateProfessionalPhoto } from './services/geminiService';
import { GenerationState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    isProcessing: false,
    error: null,
    originalImage: null,
    resultImage: null,
    status: 'idle',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setState(prev => ({ ...prev, error: "โปรดเลือกไฟล์รูปภาพเท่านั้น" }));
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setState({
          isProcessing: false,
          error: null,
          originalImage: event.target?.result as string,
          resultImage: null,
          status: 'idle',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcess = async () => {
    if (!state.originalImage) return;

    setState(prev => ({ 
      ...prev, 
      isProcessing: true, 
      status: 'processing', 
      error: null 
    }));

    try {
      const result = await generateProfessionalPhoto(state.originalImage);
      setState(prev => ({
        ...prev,
        isProcessing: false,
        resultImage: result,
        status: 'done',
        error: null
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isProcessing: false,
        status: 'idle',
        error: err.message || "เกิดข้อผิดพลาดในการสร้างรูปภาพ โปรดลองอีกครั้ง"
      }));
    }
  };

  const handleReset = () => {
    setState({
      isProcessing: false,
      error: null,
      originalImage: null,
      resultImage: null,
      status: 'idle',
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDownload = () => {
    if (!state.resultImage) return;
    const link = document.createElement('a');
    link.href = state.resultImage;
    link.download = 'professional-id-portrait.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      {state.isProcessing && <ProcessingOverlay />}

      <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            สร้างภาพถ่ายติดบัตร <span className="text-blue-600">อสม. มืออาชีพ</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            เปลี่ยนรูปถ่ายเล่นของคุณให้เป็นภาพถ่ายติดบัตรระดับพรีเมียม 
            ใบหน้าเหมือนเดิม 100% สวมสูทสีน้ำเงินพร้อมตรา อสม. และฉากหลังสีฟ้าไล่ระดับ
          </p>
        </div>

        {!state.resultImage ? (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="p-8 md:p-12">
              {!state.originalImage ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 rounded-2xl p-12 flex flex-col items-center justify-center hover:border-blue-500 hover:bg-blue-50/50 transition-all cursor-pointer group"
                >
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-slate-400 group-hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold text-slate-700">อัปโหลดรูปภาพของคุณ</p>
                  <p className="text-sm text-slate-500 mt-2">ลากและวางไฟล์ หรือคลิกเพื่อเลือก (PNG, JPG)</p>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    accept="image/*"
                  />
                </div>
              ) : (
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-full md:w-1/2">
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                      <img 
                        src={state.originalImage} 
                        alt="Original" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 mb-2">รูปภาพที่เลือกไว้</h3>
                      <p className="text-slate-500 text-sm">เราจะใช้โครงหน้าจากรูปนี้เพื่อสร้างรูปติดบัตรใหม่ที่ดูเป็นธรรมชาติที่สุด</p>
                    </div>

                    <ul className="space-y-3">
                      {[
                        "คงรูปหน้าเดิม 100%",
                        "สวมสูทสีน้ำเงิน พร้อมตรา อสม.",
                        "ปรับผิวเนียนใส",
                        "ฉากหลังฟ้าไล่โทนแบบสตูดิโอ"
                      ].map((feature, i) => (
                        <li key={i} className="flex items-center text-sm text-slate-600 font-medium">
                          <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="flex gap-3">
                      <button 
                        onClick={handleProcess}
                        className="flex-grow bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-blue-500/20 transition-all flex items-center justify-center space-x-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span>สร้างรูปตอนนี้เลย</span>
                      </button>
                      <button 
                        onClick={handleReset}
                        className="bg-slate-100 text-slate-600 p-4 rounded-xl hover:bg-slate-200 transition-colors"
                        title="เปลี่ยนรูปภาพ"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>

                    {state.error && (
                      <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm flex items-start">
                        <svg className="w-5 h-5 mr-2 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {state.error}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Result Frame */}
              <div className="bg-white p-4 rounded-3xl shadow-2xl border border-slate-100">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100">
                  <img 
                    src={state.resultImage} 
                    alt="Professional Result" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                    AI Generated
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-2">
                  <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold mb-2">สำเร็จเรียบร้อย!</div>
                  <h2 className="text-3xl font-bold text-slate-900">รูปภาพ อสม. ของคุณพร้อมแล้ว</h2>
                  <p className="text-slate-500">
                    รูปภาพได้รับการปรับปรุงคุณภาพ สวมสูทสีน้ำเงินพร้อมตรา อสม. 
                    คุณสามารถบันทึกไปใช้งานได้ทันที
                  </p>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={handleDownload}
                    className="w-full bg-blue-600 text-white font-bold py-5 rounded-2xl shadow-lg hover:bg-blue-700 hover:shadow-blue-500/20 transition-all flex items-center justify-center space-x-2 text-lg"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span>ดาวน์โหลดรูปภาพ</span>
                  </button>
                  <button 
                    onClick={handleReset}
                    className="w-full bg-white text-slate-600 font-semibold py-4 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span>ทำใหม่อีกครั้ง</span>
                  </button>
                </div>

                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <h4 className="text-sm font-bold text-blue-800 mb-1">เคล็ดลับ:</h4>
                  <p className="text-xs text-blue-600 leading-relaxed">
                    เพื่อให้ได้ผลลัพธ์ที่ดีที่สุด แนะนำให้ใช้รูปถ่ายที่หน้าตรง เห็นใบหน้าชัดเจน ไม่ถูกปิดบังด้วยแว่นกันแดดหรือหน้ากาก
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                รายละเอียดการปรับแต่ง (AI Analysis)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Identity Matching", desc: "ใช้การวิเคราะห์เชิงลึกเพื่อรักษาจุดเด่นบนใบหน้าให้คงเดิมที่สุด", icon: "👤" },
                  { title: "Smart Retouching", desc: "เกลี่ยผิวให้เนียนใส ลบรอยจุดด่างดำอย่างเป็นธรรมชาติ", icon: "✨" },
                  { title: "Smart Fitting & Badge", desc: "ระบบวิเคราะห์สรีระเพื่อสวมสูทและติดตรา อสม. อย่างถูกต้อง", icon: "🏷️" }
                ].map((item, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl border border-slate-100">
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className="font-bold text-slate-800 text-sm mb-1">{item.title}</div>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
