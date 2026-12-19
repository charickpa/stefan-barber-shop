import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePageSEO } from '../hooks/usePageSEO';
import { SHOP_BRANCHES } from '../data/branchesAndReviews';

export default function Contact() {
  const { lang, t } = useLanguage();

  usePageSEO({
    title:
      lang === 'en'
        ? 'Contact & Location | Stefan Master Club Barber Shop Bangtao Phuket'
        : 'ติดต่อและแผนที่ร้านตัดผมภูเก็ต | Stefan Master Club หาดบางเทา เชิงทะเล',
    description:
      lang === 'en'
        ? 'Visit Stefan Master Club Barber Shop at 322 Moo 2 Srisoontorn Rd, Bangtao Beach, Cherngtalay, Phuket. Call 080-221-0009. Open daily.'
        : 'ที่อยู่และแผนที่ร้านตัดผมภูเก็ต Stefan Master Club 322 หมู่ 2 ถ.ศรีสุนทร หาดบางเทา ต.เชิงทะเล อ.ถลาง จ.ภูเก็ต โทร 080-221-0009 เปิดบริการทุกวัน',
  });

  // สร้าง URL ค้นหา Google Maps อัตโนมัติจากชื่อร้านและที่อยู่
  const mapSearchUrl = "https://maps.google.com/maps?q=322%20Moo%202%20Srisoontorn%20Road%20Bangtao%20Beach%20Cherngtalay%20Thalang%20Phuket&t=&z=16&ie=UTF8&iwloc=&output=embed";
  const externalMapUrl = "https://www.google.com/maps/search/?api=1&query=322+Moo+2+Srisoontorn+Road+Bangtao+Beach+Cherngtalay+Thalang+Phuket";

  return (
    <div className="text-white min-h-screen py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 vision-glass-subtle text-amber-300 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            <span>✦</span>
            <span>STEFAN MASTER CLUB</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-white drop-shadow-sm">
            {lang === 'en' ? "Contact Us" : "ติดต่อเรา"}
          </h1>
          <p className="text-white/75 text-base sm:text-lg max-w-2xl mx-auto">
            {lang === 'en'
              ? "Visit our barbershop in Bangtao Beach, Phuket or call us for appointments."
              : "แวะมาหาเราที่หาดบางเทา ภูเก็ต หรือโทรสอบถาม / สำรองคิวล่วงหน้า"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          {/* LEFT: visionOS Settings-Style Spatial Info Cards */}
          <div className="space-y-5">
            <div className="vision-glass vision-card-hover rounded-[28px] p-6 sm:p-7 flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-amber-400/20 border border-amber-300/35 flex items-center justify-center text-lg shrink-0">
                📍
              </div>
              <div>
                <h3 className="text-amber-300 text-xs font-bold uppercase tracking-widest mb-1.5">
                  {lang === 'en' ? "Location" : "สถานที่ตั้ง"}
                </h3>
                <p className="text-white font-bold text-lg mb-1">Stefan Master Club Phuket</p>
                <p className="text-white/75 text-sm leading-relaxed">
                  {t('address')}
                </p>
              </div>
            </div>

            <div className="vision-glass vision-card-hover rounded-[28px] p-6 sm:p-7 flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-emerald-400/20 border border-emerald-300/35 flex items-center justify-center text-lg shrink-0">
                📞
              </div>
              <div>
                <h3 className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-1.5">
                  {lang === 'en' ? "Phone & Booking" : "เบอร์โทรศัพท์ / จองคิว"}
                </h3>
                <a 
                  href="tel:0802210009" 
                  className="text-2xl font-bold text-white hover:text-amber-300 transition inline-block mb-1"
                >
                  080-221-0009
                </a>
                <p className="text-white/60 text-xs">
                  {lang === 'en' ? "* Call us directly during operating hours" : "* โทรหาเราโดยตรงในเวลาทำการ"}
                </p>
              </div>
            </div>

            <div className="vision-glass vision-card-hover rounded-[28px] p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-sky-400/20 border border-sky-300/35 flex items-center justify-center text-base">
                  ⏰
                </div>
                <h3 className="text-sky-200 text-xs font-bold uppercase tracking-widest">
                  {t('hours')}
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-white/85">
                <li className="flex justify-between border-b border-white/15 pb-3">
                  <span>SATURDAY - THURSDAY</span>
                  <span className="font-bold text-white">10:00 AM - 07:00 PM</span>
                </li>
                <li className="flex justify-between pt-1">
                  <span className="text-amber-300 font-semibold">FRIDAY</span>
                  <span className="font-bold text-amber-300">02:00 PM - 07:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT: MAP WINDOW */}
          <div className="vision-glass rounded-[32px] p-4 sm:p-5 h-[420px] lg:h-[520px] flex flex-col justify-between">
            <div className="w-full h-full rounded-[22px] overflow-hidden border border-white/20">
              <iframe
                title="Stefan Master Club Phuket Location"
                src={mapSearchUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
            <div className="pt-4 text-center">
              <a
                href={externalMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block vision-pill-accent font-bold px-6 py-2.5 rounded-full text-sm"
              >
                🗺️ {lang === 'en' ? "Open in Google Maps" : "เปิดแผนที่ใน Google Maps"}
              </a>
            </div>
          </div>
        </div>

        {/* ALL 5 BRANCHES DIRECTORY */}
        <div className="mt-16 pt-12 border-t border-white/15">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 vision-glass-subtle text-amber-300 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-3">
              <span>📍</span>
              <span>{lang === 'en' ? '5 LOCATIONS IN PHUKET' : 'ครบทั้ง 5 สาขาในภูเก็ต'}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              {lang === 'en' ? 'All Stefan Barber Shop Branches' : 'สาขาทั้งหมดของ Stefan Barber Shop'}
            </h2>
            <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto">
              {lang === 'en'
                ? 'Choose the branch nearest to you across Bangtao, Choeng Thale, Lagoon Road, and Thalang.'
                : 'เลือกใช้บริการสาขาที่ใกล้คุณได้ทั้งย่านหาดบางเทา เชิงทะเล ถนนลากูน และเทพกระษัตรี ถลาง'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SHOP_BRANCHES.map((branch) => (
              <div
                key={branch.id}
                className="vision-glass vision-card-hover rounded-[26px] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="vision-glass-subtle text-amber-300 text-xs font-bold px-3 py-1 rounded-full">
                      {lang === 'en' ? branch.shortNameEn : branch.shortNameTh}
                    </span>
                    <span className="text-xs font-semibold text-white/85 whitespace-nowrap">
                      ★ {branch.rating} ({branch.reviewsCount})
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 leading-snug">
                    {branch.name}
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                    📍 {lang === 'en' ? branch.addressEn : branch.addressTh}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/15">
                  <a
                    href={`tel:${branch.tel}`}
                    className="vision-pill-glass px-3.5 py-1.5 rounded-full text-xs font-semibold"
                  >
                    📞 {branch.phone}
                  </a>
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vision-pill-accent px-3.5 py-1.5 rounded-full text-xs font-bold"
                  >
                    Google Maps ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}