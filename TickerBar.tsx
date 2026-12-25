import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { Announcement, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface TickerBarProps {
  announcements: Announcement[];
  currentLanguage: Language;
}

export const TickerBar: React.FC<TickerBarProps> = ({ announcements, currentLanguage }) => {
  const t = TRANSLATIONS[currentLanguage];
  const todayStr = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();

  // Filter active and unexpired announcements
  const activeList = announcements.filter((a) => {
    if (!a.active) return false;
    if (a.startDate && a.startDate > todayStr) return false;
    if (a.endDate && a.endDate < todayStr) return false;
    return true;
  });

  // Rotating state: 10 seconds per announcement with smooth fade transition
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeState, setFadeState] = useState<'in' | 'out'>('in');

  useEffect(() => {
    if (activeList.length <= 1) return;

    const interval = setInterval(() => {
      setFadeState('out');
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % activeList.length);
        setFadeState('in');
      }, 400);
    }, 10000);

    return () => clearInterval(interval);
  }, [activeList.length]);

  if (activeList.length === 0) {
    return (
      <footer className="w-full h-[76px] min-h-[76px] max-h-[76px] px-8 flex items-center justify-between rounded-2xl bg-[#062428]/80 border border-[#145A5F]/40 text-teal-100/90 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md shrink-0 overflow-hidden box-border">
        <div className="flex items-center gap-4">
          <img src="/assets/logo/wsb-logo.png" alt="WSB" className="w-7 h-7 object-contain inline-block shrink-0" />
          <span className="font-cinzel text-[#FFDF78] font-black text-[19px] tracking-wider">WSB HAMBURG MESCİDİ</span>
          <span className="text-teal-400/40 font-bold text-[19px]">·</span>
          <span className="text-teal-100/80 text-[16px] font-medium">Wilhelmsburger Sport- und Bildungszentrum e.V.</span>
        </div>
        <div className="font-arabic text-[#FFDF78] text-[22px] font-bold shrink-0" dir="rtl">
          اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ
        </div>
      </footer>
    );
  }

  const safeIndex = currentIndex % activeList.length;
  const currentAnn = activeList[safeIndex];
  const currentTitle = currentAnn ? (currentAnn.title[currentLanguage] || currentAnn.title.tr) : '';
  const currentContent = currentAnn ? (currentAnn.content[currentLanguage] || currentAnn.content.tr) : '';

  return (
    <footer className="w-full h-[76px] min-h-[76px] max-h-[76px] flex items-center rounded-2xl bg-[#062428]/80 border border-[#145A5F]/40 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md overflow-hidden shrink-0 box-border text-white">
      {/* Ticker Prefix Badge */}
      <div className="relative z-20 flex items-center gap-3 px-6 h-full bg-[#0B353A] border-r border-[#145A5F]/40 text-[#FFDF78] font-black text-[17px] uppercase tracking-wider shrink-0 select-none">
        <Bell className="w-4 h-4 text-[#FFDF78] animate-bounce shrink-0" />
        <span className="font-cinzel">{t.announcements}</span>
      </div>

      {/* Middle Rotating Announcement Area */}
      <div className="flex-1 h-full min-w-0 flex items-center justify-between px-6 overflow-hidden">
        <div
          key={`${safeIndex}-${currentLanguage}`}
          className={`flex items-center gap-4 min-w-0 transition-all duration-400 ease-out transform ${
            fadeState === 'in' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
          dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}
        >
          {currentTitle && (
            <span className="px-3.5 py-1 rounded-lg text-[15px] font-bold bg-[#041A1E] text-[#FFDF78] border border-[#D4AF37]/40 shrink-0">
              {currentTitle}
            </span>
          )}
          <span className="text-[20px] font-semibold text-teal-50 tracking-wide truncate">
            {currentContent}
          </span>
        </div>

        {/* Step Indicator Dots for Rotating Announcements */}
        {activeList.length > 1 && (
          <div className="flex items-center gap-2 shrink-0 pl-4">
            {activeList.map((_, idx) => (
              <span
                key={idx}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === safeIndex
                    ? 'w-7 bg-[#FFDF78]'
                    : 'w-2 bg-teal-600/30'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Right Brand Mark */}
      <div className="relative z-20 px-6 h-full flex items-center bg-[#0B353A] border-l border-[#145A5F]/40 text-[15px] font-bold text-teal-200/80 font-mono tracking-wider shrink-0 select-none">
        HAMBURG
      </div>
    </footer>
  );
};
