import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { usePageSEO } from "../hooks/usePageSEO";

export default function Gallery() {
  const { lang } = useLanguage();

  usePageSEO({
    title:
      lang === "en"
        ? "Haircut Gallery & Portfolio | Stefan Master Club Barber Shop Phuket"
        : "ผลงานทรงผมชาย สกินเฟด โกนหนวด | ร้านตัดผมภูเก็ต Stefan Master Club",
    description:
      lang === "en"
        ? "Browse real men's haircut, skin fade, beard grooming, and styling portfolio from Stefan Master Club Barber Shop in Bangtao, Phuket."
        : "รวมผลงานตัดผมชาย ทรงสกินเฟด ตัดผมยาวชาย โกนหนวดแต่งเครา และตัดผมเด็ก จากช่างมืออาชีพร้านตัดผมภูเก็ต Stefan Master Club บางเทา",
  });

  // รายการผลงาน gallery พร้อมคำอธิบายภาพ (alt) สำหรับ SEO
  const galleryItems = [
    {
      title: lang === "en" ? "Haircut" : "ตัดผมแต่งทรง",
      alt:
        lang === "en"
          ? "Men's Haircut and Skin Fade at Stefan Master Club Barber Shop Phuket"
          : "ผลงานตัดผมชายและสกินเฟด ร้านตัดผมภูเก็ต Stefan Master Club บางเทา",
      category: "Haircut",
      img: `${import.meta.env.BASE_URL}images/HC.jpg`
    },
    {
      title: lang === "en" ? "Beard Grooming" : "โกนหนวด & ตกแต่งเครา",
      alt:
        lang === "en"
          ? "Beard Trim and Hot Towel Shave in Bangtao Phuket"
          : "บริการโกนหนวดและตกแต่งเคราผ้าร้อน ร้านตัดผมในภูเก็ต บางเทา",
      category: "Beard",
      img: `${import.meta.env.BASE_URL}images/beard.jpg`,
    },
    {
      title:
        lang === "en"
          ? "Haircut & Beard Combo"
          : "แพ็กเกจ ตัดผม + แต่งหนวดเครา",
      alt:
        lang === "en"
          ? "Haircut and Beard Grooming Package Phuket Barber Shop"
          : "แพ็กเกจตัดผมชายพร้อมแต่งหนวดเครา บาร์เบอร์ภูเก็ต Stefan Master Club",
      category: "Combo",
      img: `${import.meta.env.BASE_URL}images/combo.jpg`,
    },
    {
      title:
        lang === "en"
          ? "Long Hair Scissor Cut & Beard"
          : "ตัดผมยาวด้วยกรรไกร + แต่งหนวดเครา",
      alt:
        lang === "en"
          ? "Men's Long Hair Scissor Cut and Beard Styling in Phuket"
          : "ตัดผมยาวชายด้วยกรรไกรและตกแต่งเครา ร้านตัดผมชายภูเก็ต",
      category: "Scissor Cut",
      img: `${import.meta.env.BASE_URL}images/lss.jpg`
    },
    {
      title: lang === "en" ? "Kids Haircut" : "ตัดผมเด็ก",
      alt:
        lang === "en"
          ? "Kids Haircut at Stefan Master Club Bangtao Phuket"
          : "บริการตัดผมเด็ก ภูเก็ต ย่านหาดบางเทา เชิงทะเล",
      category: "Kids",
      img: `${import.meta.env.BASE_URL}images/kids.jpg`,
    },
    {
      title: lang === "en" ? "Head Shave" : "โกนหัว (Head Shave)",
      alt:
        lang === "en"
          ? "Hot Towel Head Shave Service at Barber Shop Phuket"
          : "บริการโกนศีรษะพร้อมผ้าร้อน ร้านตัดผมภูเก็ต Stefan Master Club",
      category: "Shave",
      img: `${import.meta.env.BASE_URL}images/head-shave.jpg`,
    },
    {
      title: lang === "en" ? "Nose or Ear Wax" : "แว็กซ์ขนหู / ขนจมูก",
      alt:
        lang === "en"
          ? "Gentle Nose and Ear Wax Grooming in Phuket"
          : "บริการแว็กซ์ขนหูและขนจมูก ร้านบาร์เบอร์ภูเก็ต บางเทา",
      category: "Grooming",
      img: `${import.meta.env.BASE_URL}images/wax.jpg`,
    },
    {
      title: lang === "en" ? "Shampoo & Styling" : "สระผม & เซ็ตทรง",
      alt:
        lang === "en"
          ? "Men's Hair Wash and Styling at Stefan Master Club Phuket"
          : "บริการสระผม นวดศีรษะ และเซ็ตทรงชาย ภูเก็ต",
      category: "Styling",
      img: `${import.meta.env.BASE_URL}images/styling.jpg`,
    },
  ];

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
            {lang === "en" ? "Our Portfolio" : "ผลงานทรงผมของเรา"}
          </h1>
          <p className="text-white/75 text-base sm:text-lg max-w-2xl mx-auto">
            {lang === "en"
              ? "Explore haircuts and grooming styles crafted by our professional barbers in Phuket."
              : "รับชมตัวอย่างทรงผมและสไตล์การแต่งทรงจากช่างตัดผมมืออาชีพของเราในภูเก็ต"}
          </p>
        </div>

        {/* GALLERY GRID (visionOS Floating Media Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group vision-glass vision-card-hover rounded-[28px] p-3.5 flex flex-col"
            >
              <div className="relative h-64 sm:h-72 rounded-[20px] overflow-hidden border border-white/15">
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="absolute top-3.5 left-3.5 vision-glass-strong text-amber-300 text-xs font-semibold px-3 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
              <div className="px-2 pt-4 pb-1.5 flex items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition">
                  {item.title}
                </h3>
                <span className="text-white/40 text-xs">Phuket</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
