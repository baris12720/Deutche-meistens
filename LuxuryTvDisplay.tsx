import React, { useState, useEffect, useMemo } from 'react';
import {
  Wifi,
  WifiOff,
  ShieldCheck,
  Settings,
  Sparkles,
  BookOpen,
  Quote,
  Clock,
  Timer,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { Language, MosqueSettings, PrayerTimes, DailyPair } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { hijriService } from '../services/hijriService';
import { applyMinuteOffset, ApiDateInfo } from '../services/prayerTimeService';

interface LuxuryTvDisplayProps {
  timings: PrayerTimes | null;
  activePrayer: keyof PrayerTimes | null;
  nextPrayer: {
    key: keyof PrayerTimes;
    name?: string;
    time: string;
    remainingMinutes: number;
    remainingSeconds: number;
    totalSpanMinutes: number;
    progressPercentage: number;
  } | null;
  currentTime: Date;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  isOnline: boolean;
  isWakeLocked: boolean;
  settings: MosqueSettings;
  onOpenAdmin: () => void;
  autoRotateSecondsLeft?: number;
  todayPair?: DailyPair | null;
  apiDateInfo?: ApiDateInfo | null;
}

export const LuxuryTvDisplay: React.FC<LuxuryTvDisplayProps> = ({
  timings,
  activePrayer,
  nextPrayer,
  currentTime,
  currentLanguage,
  onLanguageChange,
  isOnline,
  isWakeLocked,
  settings,
  onOpenAdmin,
  autoRotateSecondsLeft,
  todayPair,
  apiDateInfo,
}) => {
  const [logoFailed, setLogoFailed] = useState<boolean>(false);
  const t = TRANSLATIONS[currentLanguage];

  // ========================================================
  // 1. LIVE HAMBURG CLOCK (COMPACT PROPORTIONAL TIME: HH:MM:SS)
  // Strictly numeric digits without locale-injected strings like "Uhr"
  // ========================================================
  const clockDigits = useMemo(() => {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Europe/Berlin',
      }).formatToParts(currentTime);

      const rawH = parts.find((p) => p.type === 'hour')?.value || String(currentTime.getHours());
      const rawM = parts.find((p) => p.type === 'minute')?.value || String(currentTime.getMinutes());
      const rawS = parts.find((p) => p.type === 'second')?.value || String(currentTime.getSeconds());

      return {
        hours: rawH.replace(/\D/g, '').padStart(2, '0'),
        minutes: rawM.replace(/\D/g, '').padStart(2, '0'),
        seconds: rawS.replace(/\D/g, '').padStart(2, '0'),
      };
    } catch {
      return {
        hours: String(currentTime.getHours()).padStart(2, '0'),
        minutes: String(currentTime.getMinutes()).padStart(2, '0'),
        seconds: String(currentTime.getSeconds()).padStart(2, '0'),
      };
    }
  }, [currentTime]);

  // ========================================================
  // 2. LIVE GREGORIAN & HIJRI DATES (FROM DİYANET API OR INTL)
  // ========================================================
  const gregorianFormatted = useMemo(() => {
    if (false && apiDateInfo?.gregorianDate) {
      // (disabled: the API long text repeats day/month/year; the local Intl format below is used)
      // API date format is DD-MM-YYYY
      const parts = apiDateInfo.gregorianDate.split('-');
      if (parts.length === 3) {
        const d = parts[0];
        const mIdx = parseInt(parts[1], 10) - 1;
        const y = parts[2];
        const monthNamesTr = [
          'OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN',
          'TEMMUZ', 'AĞUSTOS', 'EYLÜL', 'EKİM', 'KASIM', 'ARALIK'
        ];
        const weekdayEn = apiDateInfo.gregorianWeekday || '';
        const weekdayTrMap: Record<string, string> = {
          Monday: 'PAZARTESİ',
          Tuesday: 'SALI',
          Wednesday: 'ÇARŞAMBA',
          Thursday: 'PERŞEMBE',
          Friday: 'CUMA',
          Saturday: 'CUMARTESİ',
          Sunday: 'PAZAR',
        };
        const weekdayName = weekdayTrMap[weekdayEn] || weekdayEn.toUpperCase();
        return `${d} ${monthNamesTr[mIdx] || ''} ${y} ${weekdayName}`.trim();
      }
    }
    // Fallback using standard format
    return new Intl.DateTimeFormat('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      weekday: 'long',
    }).format(currentTime).toUpperCase();
  }, [apiDateInfo, currentTime]);

  const hijriFormatted = useMemo(() => {
    {
      // Diyanet long Hijri text, e.g. "20 Cemaziyelevvel 1448"; weekday or other extras are cut off
      const match = /^\s*(\d{1,2}\s+\S+\s+\d{4})/.exec(apiDateInfo?.hijriMonthAr || '');
      if (match) return `${match[1]} H.`;
    }
    return hijriService.formatHijriDate(currentTime, currentLanguage, settings.hijriDateAdjustment);
  }, [apiDateInfo, currentTime, currentLanguage, settings.hijriDateAdjustment]);

  // ========================================================
  // 3. NAMAZ VAKİTLERİ (DİYANET EŞLEŞTİRMESİ & İKAMET)
  // ========================================================
  const focusPrayerKey: keyof PrayerTimes = (activePrayer || nextPrayer?.key || 'Dhuhr') as keyof PrayerTimes;
  const targetNextKey: keyof PrayerTimes = (nextPrayer?.key || 'Dhuhr') as keyof PrayerTimes;

  const getIqamahTime = (prayerKey: keyof PrayerTimes, adhanTime: string): string => {
    if (prayerKey === 'Sunrise') return '--';
    if (!adhanTime || adhanTime === '--:--') return '--:--';

    const defaultOffsets = {
      Fajr: 25,
      Dhuhr: 15,
      Asr: 15,
      Maghrib: 10,
      Isha: 15,
    };
    const offset =
      settings.iqamaOffsets?.[prayerKey as keyof typeof defaultOffsets] ??
      defaultOffsets[prayerKey as keyof typeof defaultOffsets] ??
      15;
    return applyMinuteOffset(adhanTime, offset);
  };

  const prayerRows: { key: keyof PrayerTimes; name: string }[] = [
    { key: 'Fajr', name: 'İmsak' },
    { key: 'Sunrise', name: 'Güneş' },
    { key: 'Dhuhr', name: 'Öğle' },
    { key: 'Asr', name: 'İkindi' },
    { key: 'Maghrib', name: 'Akşam' },
    { key: 'Isha', name: 'Yatsı' },
  ];

  // ========================================================
  // 4. SAĞ BLOK DİNAMİK SLAYT DÖNGÜSÜ (30 SANİYEDE BİR GEÇİŞ)
  // Slayt 0: Geri Sayım Sayacı (30 sn)
  // Slayt 1: Günün Âyet-i Kerîmesi (30 sn)
  // Slayt 2: Günün Hadîs-i Şerîfi (30 sn)
  // ========================================================
  const [activeSlide, setActiveSlide] = useState<0 | 1 | 2>(0);
  const [slideFade, setSlideFade] = useState<boolean>(true);
  const [slideSecondsLeft, setSlideSecondsLeft] = useState<number>(30);

  useEffect(() => {
    // 1-second countdown ticker for active slide progress
    const ticker = setInterval(() => {
      setSlideSecondsLeft((prev) => {
        if (prev <= 1) {
          // Trigger soft fade out
          setSlideFade(false);

          setTimeout(() => {
            setActiveSlide((curr) => ((curr + 1) % 3) as 0 | 1 | 2);
            setSlideFade(true);
          }, 450); // 450ms smooth fade transition

          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(ticker);
  }, []);

  // Manual jump to slide if user clicks indicator
  const handleSelectSlide = (idx: 0 | 1 | 2) => {
    if (idx === activeSlide) return;
    setSlideFade(false);
    setTimeout(() => {
      setActiveSlide(idx);
      setSlideSecondsLeft(30);
      setSlideFade(true);
    }, 300);
  };

  // ========================================================
  // 5. COUNTDOWN MATH (SS:DD:SS)
  // ========================================================
  const totalRemainingSeconds = nextPrayer
    ? nextPrayer.remainingMinutes * 60 + nextPrayer.remainingSeconds
    : 0;

  const countdownHours = Math.floor(totalRemainingSeconds / 3600);
  const countdownMinutes = Math.floor((totalRemainingSeconds % 3600) / 60);
  const countdownSeconds = totalRemainingSeconds % 60;

  const countdownHoursStr = String(countdownHours).padStart(2, '0');
  const countdownMinutesStr = String(countdownMinutes).padStart(2, '0');
  const countdownSecondsStr = String(countdownSeconds).padStart(2, '0');

  const prayerTurkishNames: Record<keyof PrayerTimes, string> = {
    Fajr: 'İMSAK',
    Sunrise: 'GÜNEŞ',
    Dhuhr: 'ÖĞLE',
    Asr: 'İKİNDİ',
    Maghrib: 'AKŞAM',
    Isha: 'YATSI',
  };

  const nextPrayerNameTr = prayerTurkishNames[targetNextKey] || targetNextKey.toUpperCase();

  // ========================================================
  // 6. GÜNÜN ÂYETİ VE HADÎSİ İÇERİKLERİ
  // ========================================================
  const ayahArabic = todayPair?.ayah?.arabic || '';
  const ayahMeal = todayPair?.ayah?.translations?.tr || todayPair?.ayah?.translations?.[currentLanguage] || '';
  const ayahSurah = todayPair?.ayah?.surahName?.tr || todayPair?.ayah?.surahName?.[currentLanguage] || '';
  const ayahNumber = todayPair?.ayah?.ayahNumber || '';
  const ayahRef = todayPair?.ayah?.reference || "Kur'an-ı Kerim";

  const hadithArabic = todayPair?.hadith?.arabic || '';
  const hadithMeal = todayPair?.hadith?.translations?.tr || todayPair?.hadith?.translations?.[currentLanguage] || '';
  const hadithNarrator = todayPair?.hadith?.narrator?.tr || todayPair?.hadith?.narrator?.[currentLanguage] || '';
  const hadithSource = todayPair?.hadith?.source || '';

  return (
    <div
      dir="ltr"
      style={{ direction: 'ltr', width: 1872, height: 936 }}
      className="w-[1872px] h-[936px] flex gap-[24px] overflow-hidden select-none box-border relative text-white"
    >
      {/* ========================================================
          BACKGROUND LAYER:
          1. Koyu Petrol Mavisi Radyal Gradyan (#0B353A -> #041A1E)
          2. %5 Opaklıkta İslamî Geometrik Yıldız Deseni
          3. Sağ Altta Silüet Kubbe ve Minareler
          ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {/* SVG Arabesk Geometrik Doku */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.05]"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="islamic-pattern-bg"
              x="0"
              y="0"
              width="120"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 10 L 72 38 L 102 38 L 78 55 L 88 84 L 60 67 L 32 84 L 42 55 L 18 38 L 48 38 Z"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <path
                d="M 60 0 L 60 120 M 0 60 L 120 60"
                stroke="#FFFFFF"
                strokeWidth="1"
                strokeDasharray="2 4"
              />
              <circle cx="60" cy="60" r="42" fill="none" stroke="#FFFFFF" strokeWidth="1" />
              <polygon
                points="60,18 102,60 60,102 18,60"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-pattern-bg)" />
        </svg>

        {/* Sağ Altta Mescit & Minare Silüeti */}
        <div className="absolute right-0 bottom-0 w-[780px] h-[320px] opacity-[0.14] pointer-events-none">
          <svg viewBox="0 0 1000 450" fill="#041A1E" className="w-full h-full">
            <path d="M 600 450 L 600 240 Q 600 170, 670 140 Q 740 170, 740 240 L 740 450 Z" />
            <path d="M 670 140 L 670 110 L 666 110 L 670 95 L 674 110 L 670 110 Z" fill="#E5A93C" />
            <path d="M 490 450 L 490 270 Q 490 210, 545 190 Q 600 210, 600 270 L 600 450 Z" opacity="0.8" />
            <path d="M 545 190 L 545 165 L 542 165 L 545 152 L 548 165 L 545 165 Z" fill="#E5A93C" />
            <path d="M 740 450 L 740 270 Q 740 210, 795 190 Q 850 210, 850 270 L 850 450 Z" opacity="0.8" />
            <path d="M 870 450 L 870 80 L 860 80 L 880 30 L 900 80 L 890 80 L 890 450 Z" />
            <rect x="862" y="150" width="36" height="12" rx="3" fill="#0B353A" />
            <rect x="864" y="240" width="32" height="10" rx="2" fill="#0B353A" />
            <path d="M 880 30 L 880 12 L 877 12 L 880 0 L 883 12 L 880 12 Z" fill="#E5A93C" />
            <path d="M 440 450 L 440 120 L 432 120 L 448 70 L 464 120 L 456 120 L 456 450 Z" opacity="0.9" />
            <rect x="434" y="180" width="30" height="10" rx="2" fill="#0B353A" />
          </svg>
        </div>
      </div>

      {/* ========================================================
          SOL SÜTUN (%30 GENİŞLİK: 560px)
          1. Kompakt Tek Satır Saat (15:30:18 Uhr) + Tarih
          2. Dikey Namaz Vakitleri Tablosu (İmsak, Güneş, Öğle, İkindi, Akşam, Yatsı)
             Ayrı "Ezan" ve "İkamet" Kolonları
          ======================================================== */}
      <aside
        dir="ltr"
        style={{ direction: 'ltr', width: 560 }}
        className="relative z-10 w-[560px] h-[936px] flex flex-col justify-between p-6 rounded-3xl bg-[#062428]/85 border border-[#145A5F]/40 shadow-[0_16px_50px_rgba(0,0,0,0.4)] backdrop-blur-md overflow-hidden box-border shrink-0"
      >
        {/* 1. SAAT ALANI: DÜZELTİLMİŞ VE ORANTILI TEK SATIR (HH:MM:SS) */}
        <div className="w-full flex flex-col items-center justify-center pt-2 pb-4 border-b border-[#145A5F]/50 shrink-0">
          {/* Tek satırda hizalanmış, birbirine yakın ve doğru oranlı dijital saat */}
          <div
            dir="ltr"
            className="flex items-baseline justify-center font-mono tabular-nums leading-none tracking-tight select-none"
          >
            <span className="text-[74px] font-black text-white tracking-tight">
              {clockDigits.hours}:{clockDigits.minutes}
            </span>
            <span className="text-[38px] font-bold text-[#E5A93C] ml-1.5 tabular-nums">
              :{clockDigits.seconds}
            </span>
          </div>

          {/* Canlı Miladî ve Hicrî Tarih Çizgisi */}
          <div className="mt-2.5 flex items-center justify-center gap-2.5 text-[14px] font-bold tracking-wider uppercase text-center">
            <span className="text-teal-100">{gregorianFormatted}</span>
            <span className="text-[#E5A93C]">·</span>
            <span className="text-[#E5A93C] font-arabic font-bold text-[16px]">{hijriFormatted}</span>
          </div>
        </div>

        {/* 2. DİKEY NAMAZ VAKİTLERİ TABLOSU (SADECE NAMAZ SAATLERİ - İKAME KALDIRILDI) */}
        <div className="w-full flex-1 flex flex-col justify-between pt-4 overflow-hidden">
          {/* Tablo Başlık Satırı */}
          <div className="w-full h-[36px] flex items-center justify-between px-6 text-[15px] font-black tracking-widest text-teal-200/70 uppercase border-b border-[#145A5F]/40 shrink-0">
            <span>{t.tablePrayer}</span>
            <span>VAKİT SAATİ</span>
          </div>

          {/* 6 Vakit Satırı */}
          <div className="w-full flex-1 flex flex-col justify-between py-2 gap-2 overflow-hidden">
            {prayerRows.map((row) => {
              const isFocus = focusPrayerKey === row.key;
              const prayerTime = timings ? timings[row.key] || '--:--' : '--:--';

              return (
                <div
                  key={row.key}
                  className={`w-full h-[98px] flex items-center justify-between px-6 rounded-2xl transition-all duration-300 box-border ${
                    isFocus
                      ? 'bg-gradient-to-r from-[#E5A93C]/25 via-[#E5A93C]/15 to-[#E5A93C]/25 border-2 border-[#E5A93C] shadow-[0_0_28px_rgba(229,169,60,0.35)] text-white'
                      : 'bg-[#093035]/40 hover:bg-[#093035]/60 border border-[#145A5F]/30 text-white'
                  }`}
                >
                  {/* Vakit Adı */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    {isFocus && (
                      <span className="w-3 h-3 rounded-full bg-[#E5A93C] shadow-[0_0_12px_#E5A93C] shrink-0 animate-ping" />
                    )}
                    <span
                      className={`text-[35px] font-bold tracking-wide uppercase truncate ${
                        isFocus ? 'text-[#FFDF78] font-black font-cinzel' : 'text-white'
                      }`}
                    >
                      {row.name}
                    </span>
                  </div>

                  {/* Namaz Saati */}
                  <div className="text-right font-mono text-[56px] font-black tracking-tight tabular-nums" dir="ltr">
                    <span className={isFocus ? 'text-[#FFDF78]' : 'text-white'}>
                      {prayerTime}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Diyanet Entegrasyon & Konum Alt Rozeti */}
          <div className="w-full pt-2 border-t border-[#145A5F]/40 flex items-center justify-between text-[13px] text-teal-200/70 font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{(window as any).__wsbSrcLabel ? (window as any).__wsbSrcLabel() : 'DİYANET RESMİ TAKVİMİ'}</span>
            </span>
            <span>HAMBURG (CET)</span>
          </div>
        </div>
      </aside>

      {/* ========================================================
          SAĞ BLOK (%70 GENİŞLİK: 1288px)
          30 Saniyede Bir Sırayla Dönen Dinamik Slayt Alanı:
          - Slayt 1 (30 sn): Devasa Geri Sayım Sayacı (SS:DD:SS)
          - Slayt 2 (30 sn): Günün Âyet-i Kerîmesi (Arapça Hat + Türkçe Meâl)
          - Slayt 3 (30 sn): Günün Hadîs-i Şerîfi (Arapça Hat + Türkçe Tercüme)
          ======================================================== */}
      <main
        dir="ltr"
        style={{ direction: 'ltr', width: 1288 }}
        className="relative z-10 w-[1288px] h-[936px] flex flex-col justify-between overflow-hidden box-border shrink-0"
      >
        {/* ÜST MESCİT BİLGİ & SLAYT KONTROL BAŞLIĞI (~72px) */}
        <header className="w-full h-[72px] flex items-center justify-between px-7 rounded-3xl bg-[#062428]/80 border border-[#145A5F]/40 backdrop-blur-md shrink-0">
          {/* Mescit Logosu ve Adı */}
          <div className="flex items-center gap-4 min-w-0">
            {!logoFailed ? (
              <img
                src="/assets/logo/wsb-logo.png"
                alt="WSB Hamburg"
                onError={() => setLogoFailed(true)}
                className="w-[46px] h-[46px] object-contain rounded-xl border border-[#E5A93C]/40 p-1 shrink-0 bg-[#0B353A]/80 shadow-md"
              />
            ) : (
              <div className="w-[46px] h-[46px] flex items-center justify-center rounded-xl bg-[#0B353A] border border-[#E5A93C]/50 font-cinzel font-black text-[#FFDF78] text-[16px] shrink-0">
                WSB
              </div>
            )}

            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2.5">
                <h1 className="text-[22px] font-black tracking-wider text-white font-cinzel uppercase">
                  {settings.mosqueName}
                </h1>
                <span className="px-2 py-0.5 text-[11px] font-black tracking-widest text-[#FFDF78] bg-[#093035] border border-[#E5A93C]/40 rounded-full uppercase shrink-0">
                  HAMBURG
                </span>
              </div>
              <p className="text-[12px] font-medium text-teal-100/70 truncate max-w-[500px]">
                {settings.mosqueSubName}
              </p>
            </div>
          </div>

          {/* Slayt Durumu (30sn Döngü Göstergeleri) & Sistem Kontrolleri */}
          <div className="flex items-center gap-4 shrink-0">
            {/* 30 Saniye Slayt Sekmeleri (Tıklanabilir veya Otomatik Geçişli) */}
            <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-[#041A1E]/80 border border-[#145A5F]/40">
              <button
                onClick={() => handleSelectSlide(0)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-[13px] font-bold transition-all ${
                  activeSlide === 0
                    ? 'bg-gradient-to-r from-[#E5A93C] to-[#B38F24] text-black shadow-md font-black'
                    : 'text-teal-200/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                <span>1. Geri Sayım</span>
              </button>

              <button
                onClick={() => handleSelectSlide(1)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-[13px] font-bold transition-all ${
                  activeSlide === 1
                    ? 'bg-gradient-to-r from-[#E5A93C] to-[#B38F24] text-black shadow-md font-black'
                    : 'text-teal-200/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>2. Âyet-i Kerîme</span>
              </button>

              <button
                onClick={() => handleSelectSlide(2)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-[13px] font-bold transition-all ${
                  activeSlide === 2
                    ? 'bg-gradient-to-r from-[#E5A93C] to-[#B38F24] text-black shadow-md font-black'
                    : 'text-teal-200/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Quote className="w-3.5 h-3.5" />
                <span>3. Hadîs-i Şerîf</span>
              </button>

              {/* Aktif Slayt Geri Sayım Sayacı (30sn) */}
              <div
                className="px-2.5 py-0.5 font-mono text-[11px] text-[#FFDF78] font-black border-l border-[#145A5F]/40"
                title="Sıradaki slayta geçiş süresi"
              >
                {slideSecondsLeft}s
              </div>
            </div>

            {/* Diyanet / Online Durumu */}
            <div
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-[12px] font-bold border ${
                isOnline
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/60 border-rose-500/40 text-rose-200'
              }`}
            >
              {isOnline ? <Wifi className="w-3.5 h-3.5 text-emerald-300" /> : <WifiOff className="w-3.5 h-3.5 text-rose-300" />}
              <span>{isOnline ? 'CANLI' : 'ÇEVRİM DIŞI'}</span>
            </div>

            {/* Yönetici Paneli Butonu */}
            <button
              onClick={onOpenAdmin}
              className="p-2 rounded-xl bg-[#093035]/80 hover:bg-[#0B353A] border border-[#145A5F]/50 text-teal-100 hover:text-white transition-colors"
              title="Yönetici Paneli"
              aria-label="Yönetici Ayarları"
            >
              <Settings className="w-4 h-4 text-teal-200" />
            </button>
          </div>
        </header>

        {/* ========================================================
            DİNAMİK 30 SANİYELİK SLAYT ALANI (YUMUŞAK SOLMA GEÇİŞİ)
            ======================================================== */}
        <div className="w-full flex-1 flex flex-col justify-center my-3 relative overflow-hidden">
          <div
            className={`w-full h-full flex flex-col justify-between transition-opacity duration-500 ease-in-out ${
              slideFade ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* ----------------------------------------------------
                SLAYT 1 (30 SN): DEVASA GERİYE SAYIM SAYACI (SS:DD:SS)
                ---------------------------------------------------- */}
            {activeSlide === 0 && (
              <section className="w-full h-full flex flex-col items-center justify-between p-8 rounded-3xl bg-[#062428]/85 border border-[#145A5F]/40 shadow-[0_16px_50px_rgba(0,0,0,0.4)] backdrop-blur-md relative overflow-hidden box-border">
                {/* Ortam Radyal Vurgusu */}
                <div
                  className="absolute inset-0 bg-radial from-teal-500/10 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Başlık Alanı */}
                <div className="relative z-10 flex items-center gap-3 pt-2">
                  <span className="p-2.5 rounded-2xl bg-[#0B353A] border border-[#E5A93C]/40 text-[#FFDF78] shadow-md">
                    <Sparkles className="w-6 h-6 text-[#FFDF78]" />
                  </span>
                  <h2 className="text-[32px] font-black tracking-widest text-teal-100 font-cinzel uppercase text-center">
                    {nextPrayerNameTr} EZANINA KALAN SÜRE
                  </h2>
                </div>

                {/* DEVASE DİJİTAL SAYAÇ BLOKLARI (01 : 34 : 07) */}
                <div
                  dir="ltr"
                  className="relative z-10 flex items-center justify-center gap-6 my-auto text-white font-mono font-black select-none"
                >
                  {/* Saat Bloğu */}
                  <div className="flex flex-col items-center p-6 rounded-3xl bg-[#041A1E]/80 border border-[#145A5F]/50 shadow-[0_12px_40px_rgba(0,0,0,0.5)] min-w-[260px]">
                    <span className="text-[132px] leading-none tracking-tight tabular-nums text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
                      {countdownHoursStr}
                    </span>
                    <span className="mt-4 text-[16px] font-black tracking-[0.25em] text-teal-200/80 uppercase font-sans">
                      SAAT
                    </span>
                  </div>

                  {/* Yanıp Sönen Ayraç */}
                  <div className="flex flex-col items-center justify-center pb-8">
                    <span className="text-[100px] leading-none text-[#E5A93C] font-black animate-pulse select-none">
                      :
                    </span>
                  </div>

                  {/* Dakika Bloğu */}
                  <div className="flex flex-col items-center p-6 rounded-3xl bg-[#041A1E]/80 border border-[#145A5F]/50 shadow-[0_12px_40px_rgba(0,0,0,0.5)] min-w-[260px]">
                    <span className="text-[132px] leading-none tracking-tight tabular-nums text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
                      {countdownMinutesStr}
                    </span>
                    <span className="mt-4 text-[16px] font-black tracking-[0.25em] text-teal-200/80 uppercase font-sans">
                      DAKİKA
                    </span>
                  </div>

                  {/* Yanıp Sönen Ayraç */}
                  <div className="flex flex-col items-center justify-center pb-8">
                    <span className="text-[100px] leading-none text-[#E5A93C] font-black animate-pulse select-none">
                      :
                    </span>
                  </div>

                  {/* Saniye Bloğu (Altın Vurgulu) */}
                  <div className="flex flex-col items-center p-6 rounded-3xl bg-[#041A1E]/80 border-2 border-[#E5A93C]/50 shadow-[0_12px_40px_rgba(229,169,60,0.25)] min-w-[260px]">
                    <span className="text-[132px] leading-none tracking-tight tabular-nums text-[#FFDF78] drop-shadow-[0_4px_30px_rgba(229,169,60,0.5)]">
                      {countdownSecondsStr}
                    </span>
                    <span className="mt-4 text-[16px] font-black tracking-[0.25em] text-[#FFDF78]/90 uppercase font-sans">
                      SANİYE
                    </span>
                  </div>
                </div>

                {/* Vakit Detay Bilgi Rozeti (Sadece Namaz Saati - İkame Kaldırıldı) */}
                {(window as any).__wsbSpecialCard?.(
                  (t: any, p: any, k?: any) => React.createElement(t, k != null ? { ...p, key: k } : p),
                  currentLanguage,
                  settings.hijriDateAdjustment
                )}
                <div className="relative z-10 flex items-center justify-center gap-3 px-8 py-3.5 rounded-2xl bg-[#041A1E]/80 border border-[#145A5F]/50 text-teal-100 text-[18px] font-medium shadow-md">
                  <Clock className="w-5 h-5 text-[#E5A93C]" />
                  <span>
                    {nextPrayerNameTr} Vakti:{' '}
                    <span className="font-mono font-black text-white text-[22px] ml-1.5">
                      {timings ? timings[targetNextKey] : '--:--'}
                    </span>
                  </span>
                </div>
              </section>
            )}

            {/* ----------------------------------------------------
                SLAYT 2 (30 SN): GÜNÜN ÂYET-İ KERÎMESİ
                ---------------------------------------------------- */}
            {activeSlide === 1 && (
              <section className="w-full h-full flex flex-col justify-between p-8 rounded-3xl bg-[#062428]/85 border border-[#145A5F]/40 shadow-[0_16px_50px_rgba(0,0,0,0.4)] backdrop-blur-md overflow-hidden box-border">
                {/* Kart Başlığı */}
                <div className="w-full flex items-center justify-between pb-3 border-b border-[#145A5F]/40 shrink-0">
                  <div className="flex items-center gap-3">
                    <span className="p-2.5 rounded-xl bg-[#0B353A] text-[#FFDF78] border border-[#E5A93C]/40 shadow-sm">
                      <BookOpen className="w-6 h-6 text-[#FFDF78]" />
                    </span>
                    <span className="text-[26px] font-black tracking-wider text-[#FFDF78] font-cinzel">
                      GÜNÜN ÂYET-İ KERÎMESİ
                    </span>
                  </div>

                  {ayahSurah && (
                    <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#041A1E]/90 border border-[#E5A93C]/40 text-[16px] font-bold text-teal-100">
                      <span>{ayahSurah}</span>
                      <span className="text-[#E5A93C]">·</span>
                      <span>{ayahNumber}. Âyet</span>
                    </div>
                  )}
                </div>

                {/* Gövde Metinleri: Arapça Hat + Türkçe Meal */}
                <div className="w-full flex-1 flex flex-col justify-center items-center py-6 px-4 gap-6 overflow-hidden">
                  {ayahArabic ? (
                    <>
                      {/* Arapça Orijinal Metin (Amiri Hat Fontu) */}
                      <div
                        dir="rtl"
                        className="w-full font-arabic font-bold text-center text-teal-50 text-[54px] leading-[1.7] select-text px-4"
                      >
                        {ayahArabic}
                      </div>

                      {/* Türkçe Meali */}
                      <div className="w-full max-w-[1100px] text-center font-medium italic text-teal-100 text-[32px] leading-[1.55] select-text px-4">
                        “{ayahMeal}”
                      </div>
                    </>
                  ) : (
                    <p className="text-[22px] text-teal-200/60 italic">Âyet-i Kerîme yükleniyor...</p>
                  )}
                </div>

                {/* Alt Kaynak & Tasdik Satırı */}
                <div className="w-full pt-3 border-t border-[#145A5F]/40 flex items-center justify-between text-teal-200/80 shrink-0 text-[18px]">
                  <span className="font-semibold select-text">
                    {ayahRef}
                  </span>
                  <span className="font-arabic text-[#E5A93C] font-bold text-[24px]" dir="rtl">
                    صَدَقَ اللّٰهُ الْعَظِيمُ
                  </span>
                </div>
              </section>
            )}

            {/* ----------------------------------------------------
                SLAYT 3 (30 SN): GÜNÜN HADÎS-İ ŞERÎFİ
                ---------------------------------------------------- */}
            {activeSlide === 2 && (
              <section className="w-full h-full flex flex-col justify-between p-8 rounded-3xl bg-[#062428]/85 border border-[#145A5F]/40 shadow-[0_16px_50px_rgba(0,0,0,0.4)] backdrop-blur-md overflow-hidden box-border">
                {/* Kart Başlığı */}
                <div className="w-full flex items-center justify-between pb-3 border-b border-[#145A5F]/40 shrink-0">
                  <div className="flex items-center gap-3">
                    <span className="p-2.5 rounded-xl bg-[#0B353A] text-[#FFDF78] border border-[#E5A93C]/40 shadow-sm">
                      <Quote className="w-6 h-6 text-[#FFDF78]" />
                    </span>
                    <span className="text-[26px] font-black tracking-wider text-[#FFDF78] font-cinzel">
                      GÜNÜN HADÎS-İ ŞERÎFİ
                    </span>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#041A1E]/90 border border-[#E5A93C]/40 text-[16px] font-bold text-teal-100">
                    <Sparkles className="w-4 h-4 text-[#FFDF78]" />
                    <span>Hz. Muhammed (s.a.v.) ﷺ</span>
                  </div>
                </div>

                {/* Gövde Metinleri: Arapça Hat + Türkçe Tercüme */}
                <div className="w-full flex-1 flex flex-col justify-center items-center py-6 px-4 gap-6 overflow-hidden">
                  {hadithArabic ? (
                    <>
                      {/* Arapça Hadis Metni (Amiri Hat Fontu) */}
                      <div
                        dir="rtl"
                        className="w-full font-arabic font-bold text-center text-teal-50 text-[50px] leading-[1.7] select-text px-4"
                      >
                        {hadithArabic}
                      </div>

                      {/* Türkçe Tercümesi */}
                      <div className="w-full max-w-[1100px] text-center font-medium italic text-teal-100 text-[30px] leading-[1.55] select-text px-4">
                        “{hadithMeal}”
                      </div>
                    </>
                  ) : (
                    <p className="text-[22px] text-teal-200/60 italic">Hadîs-i Şerîf yükleniyor...</p>
                  )}
                </div>

                {/* Alt Râvi ve Kaynak Satırı */}
                <div className="w-full pt-3 border-t border-[#145A5F]/40 flex items-center justify-between text-teal-200/80 shrink-0 text-[18px]">
                  <div className="select-text truncate">
                    {hadithNarrator && (
                      <span>
                        <span className="font-bold text-white">{hadithNarrator}</span>
                        <span className="mx-2 text-[#E5A93C]">·</span>
                      </span>
                    )}
                    <span className="font-bold text-[#FFDF78]">{hadithSource}</span>
                  </div>
                  <span className="font-arabic text-[#E5A93C] font-bold text-[24px]">
                    ﷺ
                  </span>
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
