
import React, { useState, useEffect } from 'react';
import { TravelInfo, LoadingState } from './types';
import { fetchLatestUpdates, FIXED_ITINERARY } from './services/geminiService';
import { Card } from './components/Card';
import { Button } from './components/Button';

const App: React.FC = () => {
  const [loading, setLoading] = useState<LoadingState>(LoadingState.LOADING);
  const [updates, setUpdates] = useState<{ weather: string; events: string[]; sources: any[] } | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchLatestUpdates();
      setUpdates(data);
      setLoading(LoadingState.SUCCESS);
    };
    loadData();
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: '台中大坑x后里三天兩夜行程',
          text: '快來看看這份超棒的台中旅遊規劃！',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled or failed');
      }
    } else {
      alert('請複製網址分享：' + window.location.href);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden no-print">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000" 
            alt="Taichung Nature" 
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-[#f8fafc]"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl animate-in fade-in zoom-in duration-1000">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 backdrop-blur-xl text-white border border-white/20 mb-10">
            <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-ping"></span>
            <span className="text-sm font-bold tracking-[0.3em] uppercase">Special Curated Travel Guide</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black text-white mb-8 drop-shadow-2xl tracking-tighter leading-none">
            台中<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">深呼吸</span>
          </h1>
          <p className="text-xl md:text-3xl text-white/90 mb-14 font-light max-w-3xl mx-auto leading-relaxed">
            從大坑的翠綠山脈到后里的駿馬奔騰 <br/>
            一場結合 <span className="font-bold border-b-2 border-amber-400">慢活、運動與美食</span> 的精緻旅程。
          </p>
          <div className="flex flex-wrap justify-center gap-6">
             <a href="#itinerary" className="bg-white text-indigo-900 font-black px-12 py-5 rounded-2xl hover:bg-amber-400 hover:text-amber-900 transition-all shadow-2xl hover:-translate-y-1">
               即刻啟程
             </a>
             <button onClick={handleShare} className="bg-white/10 backdrop-blur-md text-white border border-white/30 font-bold px-8 py-5 rounded-2xl hover:bg-white/20 transition-all flex items-center gap-2">
               分享指南 <ShareIcon className="w-5 h-5" />
             </button>
          </div>
        </div>
      </header>

      <main id="itinerary" className="max-w-7xl mx-auto px-4 py-20">
        {/* Real-time Status Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 -mt-40 relative z-30 no-print">
          <Card title="即時天氣概況" icon={<CloudIcon />} className="shadow-2xl border-none hover:scale-105 transition-transform">
            <p className="text-slate-600 font-medium leading-relaxed">{updates?.weather || "正在同步最新的大氣數據..."}</p>
          </Card>
          <Card title="后里馬場動態" icon={<StarIcon />} className="shadow-2xl border-none md:col-span-2 hover:scale-[1.02] transition-transform">
            <div className="flex flex-wrap gap-3">
              {updates?.events.map((e, i) => (
                <span key={i} className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-bold border border-indigo-100 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span>
                  {e}
                </span>
              )) || <div className="animate-pulse flex gap-2"><div className="w-20 h-8 bg-slate-100 rounded-lg"></div><div className="w-32 h-8 bg-slate-100 rounded-lg"></div></div>}
            </div>
          </Card>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter">完整行程規劃</h2>
            <p className="text-slate-500 text-lg">精心設計的三天兩夜，每一哩路都是驚喜。</p>
          </div>
          <Button variant="outline" onClick={handlePrint} className="no-print">
            列印行程手冊 <PrintIcon />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-32">
            {FIXED_ITINERARY.map((day) => (
              <section key={day.day} className="relative print-break">
                <div className="flex items-center gap-8 mb-16">
                  <div className="bg-slate-900 text-white w-20 h-20 rounded-[2.5rem] flex items-center justify-center font-black text-3xl shadow-2xl relative">
                    {day.day}
                    <div className="absolute -inset-2 border-2 border-slate-900/20 rounded-[2.8rem]"></div>
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-slate-800 tracking-tight mb-2">{day.theme}</h2>
                    <div className="flex items-center gap-2 text-indigo-600 font-black text-sm tracking-[0.2em] uppercase">
                      <CalendarIcon className="w-4 h-4" />
                      Trip Day 0{day.day}
                    </div>
                  </div>
                </div>

                <div className="space-y-16 ml-10 border-l-2 border-slate-200 pl-16">
                  {day.activities.map((act, i) => (
                    <div key={i} className="group relative">
                      <div className="absolute -left-[5.3rem] top-8 w-6 h-6 bg-white border-4 border-slate-900 rounded-full z-10 group-hover:scale-150 transition-transform"></div>
                      <div className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-3xl transition-all duration-700 hover:-translate-y-3">
                        <div className="lg:flex">
                          <div className="lg:w-2/5 h-72 lg:h-auto relative overflow-hidden">
                            <img src={act.image} alt={act.location} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                            <div className="absolute bottom-6 left-6 px-5 py-2 bg-slate-900 text-white rounded-2xl text-sm font-black shadow-2xl">
                              {act.time}
                            </div>
                          </div>
                          <div className="lg:w-3/5 p-10 lg:p-14">
                            <h4 className="text-3xl font-black text-slate-900 mb-6">{act.location}</h4>
                            <p className="text-slate-500 leading-relaxed text-lg font-medium">{act.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-16 ml-24 grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="bg-amber-50 rounded-[3rem] p-10 border border-amber-100">
                      <div className="flex items-center gap-4 mb-8">
                        <div className="bg-amber-400 p-3 rounded-2xl shadow-lg">
                          <FoodIcon className="text-white" />
                        </div>
                        <h3 className="text-2xl font-black text-amber-900">在地老店必吃</h3>
                      </div>
                      <div className="space-y-6">
                        {day.food.map((f, idx) => (
                          <div key={idx} className="group cursor-default">
                            <p className="font-black text-xl text-slate-800 group-hover:text-amber-600 transition-colors">{f.name}</p>
                            <p className="text-slate-500 mt-2 leading-relaxed">{f.reason}</p>
                          </div>
                        ))}
                      </div>
                   </div>
                   {day.accommodation && (
                     <div className="bg-slate-900 text-white rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
                        <div className="flex items-center gap-4 mb-8">
                          <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg">
                            <BedIcon className="text-white" />
                          </div>
                          <h3 className="text-2xl font-black">住宿首選</h3>
                        </div>
                        <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur">
                          <p className="font-black text-2xl mb-3">{day.accommodation.name}</p>
                          <p className="text-indigo-200 leading-relaxed">{day.accommodation.reason}</p>
                        </div>
                     </div>
                   )}
                </div>
              </section>
            ))}
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 no-print">
            <div className="sticky top-12 space-y-10">
              <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[3rem] p-10 text-white shadow-2xl">
                <h3 className="text-2xl font-black mb-8">規劃亮點</h3>
                <ul className="space-y-6">
                  {[
                    "動靜合宜的慢活節奏",
                    "嚴選在地經營超過三十年老店",
                    "順暢的動線規劃，不走回頭路",
                    "結合當季后里馬場大型演出"
                  ].map((text, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <div className="bg-white/20 p-1 rounded-full"><CheckIcon className="w-4 h-4 text-amber-300" /></div>
                      <span className="font-medium opacity-90">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Card title="旅遊叮嚀" icon={<InfoIcon />}>
                <div className="space-y-4 text-slate-600 font-medium">
                  <p className="flex gap-3"><span className="text-indigo-600">•</span> 大坑山區多蚊蟲，防蚊液必備。</p>
                  <p className="flex gap-3"><span className="text-indigo-600">•</span> 后豐鐵馬道建議租用電動輔助車。</p>
                  <p className="flex gap-3"><span className="text-indigo-600">•</span> 馬場表演多為下午時段，請預留時間。</p>
                </div>
              </Card>

              {updates?.sources && (
                <Card title="資訊來源" icon={<LinkIcon />}>
                  <div className="space-y-3">
                    {updates.sources.slice(0, 3).map((s, i) => (
                      <a key={i} href={s.uri} target="_blank" rel="noopener noreferrer" className="block p-3 bg-slate-50 hover:bg-indigo-50 rounded-xl text-xs text-indigo-600 font-bold transition-colors truncate">
                        {s.title}
                      </a>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </aside>
        </div>
      </main>

      <footer className="bg-slate-900 text-white py-32 px-6 text-center no-print">
        <div className="max-w-3xl mx-auto">
          <div className="w-20 h-1 bg-amber-400 mx-auto mb-10"></div>
          <h2 className="text-5xl font-black mb-10 tracking-tighter italic">Have a Nice Trip!</h2>
          <p className="text-slate-400 text-xl mb-12 font-light leading-relaxed">
            這份指南是您探索台中的最佳夥伴。若需要更多幫助，<br/>
            歡迎隨時點擊重新規劃。
          </p>
          <div className="flex justify-center gap-8 text-white/30 font-bold text-xs tracking-widest uppercase">
            <span>© 2024 Taichung Guide</span>
            <span>Made with Gemini</span>
            <span>Verified by AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Optimized SVG Icons
const FoodIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>
);
const BedIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>
);
const CloudIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.4-1.9-4.3-4.3-4.5a7 7 0 1 0-13.2 2.1c-1.3.4-2.5 1.5-2.5 2.9 0 1.7 1.3 3 3 3h12.5Z"/></svg>
);
const StarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);
const LinkIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
);
const InfoIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
);
const CheckIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
);
const ShareIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
);
const PrintIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
);
const CalendarIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
);

export default App;
