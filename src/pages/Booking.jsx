import React from 'react';
import BookingSection from '../components/BookingSection';
import { useLanguage } from '../context/LanguageContext';
import { usePageSEO } from '../hooks/usePageSEO';

export default function Booking() {
  const { lang } = useLanguage();

  usePageSEO({
    title:
      lang === 'en'
        ? 'Book Haircut Online | Stefan Master Club Barber Shop Phuket'
        : 'จองคิวตัดผมออนไลน์ ภูเก็ต | Stefan Master Club บางเทา-สุรินทร์',
    description:
      lang === 'en'
        ? 'Book your men haircut, skin fade, or beard trim appointment online at Stefan Master Club Barber Shop in Bangtao & Surin, Phuket.'
        : 'จองคิวตัดผมชายออนไลน์ในภูเก็ต ร้าน Stefan Master Club ย่านบางเทา-สุรินทร์-เชิงทะเล เลือกช่าง เลือกวันและเวลาได้ทันที ไม่ต้องรอนาน',
  });

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen">
      <BookingSection isStandalonePage={true} />
    </div>
  );
}