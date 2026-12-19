import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { usePageSEO } from '../hooks/usePageSEO';

export default function Services() {
  const { lang } = useLanguage();

  usePageSEO({
    title:
      lang === 'en'
        ? 'Services & Pricing | Stefan Master Club Barber Shop Phuket (Bangtao)'
        : 'บริการและราคาตัดผมชายภูเก็ต | Stefan Master Club บางเทา-สุรินทร์',
    description:
      lang === 'en'
        ? 'View men haircut prices in Phuket at Stefan Master Club Bangtao: Haircut 700 THB, Haircut & Wash 900 THB, Beard Trim 300 THB, Combo 1,000 THB, Kids Cut & Coloring.'
        : 'เช็คราคาตัดผมในภูเก็ต ร้าน Stefan Master Club บางเทา ตัดผมชาย 700 บาท ตัด+สระ 900 บาท โกนหนวดแต่งเครา 300 บาท แพ็กเกจ 1,000 บาท ตัดผมเด็ก ทำสีและไฮไลท์',
  });

  // รายการบริการพร้อมราคาจากช่องที่ 2 ในรูปภาพ
  const servicesList = [
    {
      title: lang === 'en' ? "Haircut + Wash" : "ตัดผม + สระผม",
      desc: lang === 'en' 
        ? "Professional haircut, hair wash, and precision styling." 
        : "ตัดผมแต่งทรงประณีต สระผมทำความสะอาด และเซ็ตทรงสวยงาม",
      price: "900 ฿",
      time: "60 mins"
    },
    {
      title: lang === 'en' ? "Haircut" : "ตัดผม",
      desc: lang === 'en' 
        ? "Precision haircut tailored to your head shape and style." 
        : "ตัดผมทรงสวยงามประณีต เข้ากับโครงหน้าและสไตล์ของคุณ",
      price: "700 ฿",
      time: "45 mins"
    },
    {
      title: lang === 'en' ? "Beard Grooming" : "โกนหนวด & ตกแต่งเครา",
      desc: lang === 'en' 
        ? "Hot towel, precise razor line-up, and beard oil nourishment." 
        : "ประคบผ้าผืนร้อน โกนตัดแต่งทรงเคราด้วยมีดโกน และบำรุงด้วยออยล์",
      price: "300 ฿",
      time: "30 mins"
    },
    {
      title: lang === 'en' ? "Haircut & Beard" : "แพ็กเกจ ตัดผม + แต่งหนวดเครา",
      desc: lang === 'en' 
        ? "Complete grooming package including professional haircut and beard styling." 
        : "ดูแลครบสูตร บริการตัดผมพร้อมตัดแต่งทรงหนวดเคราเนี๊ยบๆ",
      price: "1,000 ฿",
      time: "60 mins"
    },
    {
      title: lang === 'en' ? "Long Hair Scissor Cut & Beard" : "ตัดผมยาวด้วยกรรไกร + แต่งหนวดเครา",
      desc: lang === 'en' 
        ? "Specialized scissor technique for long hair styling combined with full beard grooming." 
        : "เทคนิคตัดผมยาวด้วยกรรไกรโดยเฉพาะ พร้อมตกแต่งทรงหนวดเคราครบชุด",
      price: "1,200 ฿",
      time: "60 mins"
    },
    {
      title: lang === 'en' ? "Kids Haircut" : "ตัดผมเด็ก",
      desc: lang === 'en' 
        ? "Gentle and patient haircut service for children." 
        : "บริการตัดผมเด็กด้วยความประณีต เอาใจใส่ และใจเย็น",
      price: "500 ฿",
      time: ""
    },
    {
      title: lang === 'en' ? "Head Shave" : "โกนหัว (Head Shave)",
      desc: lang === 'en' 
        ? "Smooth head shave with hot towel treatment and moisturizing finish." 
        : "โกนศีรษะเรียบเนียน สะอาดตา พร้อมประคบผ้าร้อนผ่อนคลาย",
      price: "500 ฿",
      time: "30 mins"
    },
    {
      title: lang === 'en' ? "Nose or Ear Wax" : "แว็กซ์ขนหู / ขนจมูก",
      desc: lang === 'en' 
        ? "Quick and gentle waxing service for ear or nose hair removal." 
        : "บริการแว็กซ์กำจัดขนหูหรือขนจมูกอย่างอ่อนโยนและรวดเร็ว",
      price: "- ฿",
      time: "30 mins"
    },
    {
      title: lang === 'en' ? "Shampoo & Styling" : "สระผม & เซ็ตทรง",
      desc: lang === 'en' 
        ? "Relaxing head wash, scalp massage, blow dry, and professional hair styling." 
        : "สระผมผ่อนคลาย นวดหนังศีรษะ เป่าแห้ง และเซ็ตทรงด้วยผลิตภัณฑ์พรีเมียม",
      price: "300 ฿",
      time: "30 mins"
    },
    {
      title: lang === 'en' ? "Highlights" : "ทำไฮไลท์สีผม",
      desc: lang === 'en' 
        ? "Professional hair highlighting to add dimension and contrast to your look." 
        : "บริการทำไฮไลท์เพิ่มมิติและความโดดเด่นให้ทรงผมอย่างมืออาชีพ",
      price: "2500+ ฿",
      time: "60-90 mins"
    },
    {
      title: lang === 'en' ? "Hair Color" : "ทำสีผม",
      desc: lang === 'en' 
        ? "Full-head hair coloring using premium products that protect your hair." 
        : "เปลี่ยนสีผมทั่วศีรษะด้วยผลิตภัณฑ์คุณภาพพรีเมียม ถนอมเส้นผมและหนังศีรษะ",
      price: "2500+ ฿",
      time: "60-90 mins"
    }
  ];

  return (
    <div className="text-white min-h-screen py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* SECTION HEADER */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 vision-glass-subtle text-amber-300 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            <span>✦</span>
            <span>STEFAN MASTER CLUB</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-white drop-shadow-sm">
            {lang === 'en' ? "Barber Services & Pricing in Phuket" : "บริการและราคาตัดผมชายภูเก็ต"}
          </h1>
          <p className="text-white/75 text-base sm:text-lg max-w-2xl mx-auto">
            {lang === 'en' 
              ? "Professional men's haircut, skin fade, beard grooming, and hair coloring in Bangtao & Cherngtalay, Phuket."
              : "บริการตัดผมชายในภูเก็ต ย่านบางเทา-สุรินทร์-เชิงทะเล ตัดผมสกินเฟด โกนหนวดผ้าร้อน ทำสีผม ด้วยมาตรฐานพรีเมียม"}
          </p>
        </div>

        {/* SERVICES GRID (visionOS Spatial Glass Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {servicesList.map((service, index) => (
            <div 
              key={index} 
              className="vision-glass vision-card-hover rounded-[28px] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-3 gap-3">
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">{service.title}</h3>
                  <span className="vision-glass-subtle text-amber-300 font-bold text-sm px-3 py-1 rounded-full whitespace-nowrap">
                    {service.price}
                  </span>
                </div>
                <p className="text-white/75 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/60">
                <span>⏱️ {service.time || (lang === 'en' ? 'Flexible' : 'ตามความเหมาะสม')}</span>
                <Link
                  to="/booking"
                  className="text-amber-300 hover:text-white font-semibold transition"
                >
                  {lang === 'en' ? 'Book →' : 'จองบริการ →'}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="vision-glass-strong rounded-[32px] p-8 sm:p-10 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-white">
            {lang === 'en' ? "Want to book an appointment?" : "ต้องการสำรองคิวตัดผม?"}
          </h3>
          <p className="text-white/75 text-sm sm:text-base mb-7">
            {lang === 'en' 
              ? "Book online 24/7 or call us directly to reserve your slot." 
              : "จองคิวออนไลน์ได้ตลอด 24 ชม. หรือโทรสำรองคิวก่อนเข้าใช้บริการเพื่อความสะดวก"}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/booking"
              className="inline-block vision-pill-accent font-bold px-8 py-3.5 rounded-full text-sm sm:text-base"
            >
              📅 {lang === 'en' ? "Book Online Now" : "จองคิวออนไลน์"}
            </Link>
            <a
              href="tel:0802210009"
              className="inline-block vision-pill-glass font-semibold px-8 py-3.5 rounded-full text-sm sm:text-base"
            >
              📞 080-221-0009
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}