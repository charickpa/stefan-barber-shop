import React, { useState, useEffect, useCallback, useRef } from 'react';
import { drawNextUniqueBackdrop } from '../lib/unsplashBackdrop';
import { useLanguage } from '../context/LanguageContext';

export default function SpatialBackdrop() {
  const { lang } = useLanguage();
  const fallbackUrl = `${import.meta.env.BASE_URL}images/hero-bg.jpg`;

  const [current, setCurrent] = useState(() => drawNextUniqueBackdrop());
  const [displayedUrl, setDisplayedUrl] = useState(current.url);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const failedAttemptsRef = useRef(0);

  const loadBackdropImage = useCallback(
    (backdropObj) => {
      setIsTransitioning(true);
      const img = new Image();
      img.onload = () => {
        failedAttemptsRef.current = 0;
        setDisplayedUrl(backdropObj.url);
        setIsTransitioning(false);
      };
      img.onerror = () => {
        failedAttemptsRef.current += 1;
        if (failedAttemptsRef.current <= 3) {
          const retryNext = drawNextUniqueBackdrop();
          setCurrent(retryNext);
        } else {
          setDisplayedUrl(fallbackUrl);
          setIsTransitioning(false);
        }
      };
      img.src = backdropObj.url;
    },
    [fallbackUrl]
  );

  useEffect(() => {
    loadBackdropImage(current);
  }, [current, loadBackdropImage]);

  const handleNextScene = () => {
    if (isTransitioning) return;
    setCurrent(drawNextUniqueBackdrop());
  };

  return (
    <>
      {/* Fixed Full-Viewport Random Unsplash Background */}
      <div className="fixed inset-0 -z-20 overflow-hidden bg-[#121010]">
        <div
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-all duration-1000 ease-out ${
            isTransitioning ? 'opacity-65 scale-110' : 'opacity-100 scale-105'
          }`}
          style={{
            backgroundImage: `url('${displayedUrl}')`,
            filter: 'blur(7px) saturate(1.15) brightness(0.76)',
          }}
        />

        {/* Warm visionOS ambient vignette + readability veil */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 15%, rgba(251, 191, 36, 0.14) 0%, transparent 48%), radial-gradient(circle at 82% 85%, rgba(168, 85, 247, 0.08) 0%, transparent 45%), linear-gradient(180deg, rgba(14, 12, 12, 0.42) 0%, rgba(14, 12, 12, 0.50) 55%, rgba(10, 10, 12, 0.68) 100%)',
          }}
        />
      </div>

      {/* Discreet visionOS Floating Ornament Pill to Cycle Random Non-Duplicate Backdrop */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={handleNextScene}
          disabled={isTransitioning}
          title={
            lang === 'en'
              ? 'Switch random Unsplash background (no duplicates)'
              : 'สุ่มภาพพื้นหลัง Unsplash ถัดไป (ไม่ซ้ำภาพเดิม)'
          }
          className="vision-glass-strong rounded-full px-3.5 py-2 text-xs font-medium text-white/90 hover:text-white hover:bg-white/20 active:scale-95 transition-all duration-200 flex items-center gap-2 cursor-pointer"
        >
          <span
            className={`inline-block text-sm leading-none ${
              isTransitioning ? 'animate-spin' : ''
            }`}
          >
            ✦
          </span>
          <span className="hidden sm:inline">
            {lang === 'en' ? current.label : current.labelTh}
          </span>
          <span className="text-[11px] text-white/60 bg-white/10 px-2 py-0.5 rounded-full">
            {current.indexInCycle}/{current.totalCount}
          </span>
        </button>
      </div>
    </>
  );
}
