import React, { useState, useEffect, useCallback } from "react";
import { useLanguage } from "../context/LanguageContext";
import { usePageSEO } from "../hooks/usePageSEO";
import {
  SHOP_BRANCHES,
  GOOGLE_REVIEW_PHOTOS,
  getBranchById,
} from "../data/branchesAndReviews";

export default function Gallery() {
  const { lang } = useLanguage();
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  usePageSEO({
    title:
      lang === "en"
        ? "Gallery & Real Google Review Photos (5 Branches) | Stefan Barber Shop Phuket"
        : "ผลงานทรงผมและภาพรีวิว Google จริงทั้ง 5 สาขา | ร้านตัดผมภูเก็ต Stefan Barber",
    description:
      lang === "en"
        ? "Browse real customer haircut photos from Google Reviews across all 5 Stefan Barber Shop & Master Club branches in Bangtao, Choeng Thale & Thalang, Phuket."
        : "ชมภาพผลงานตัดผมชาย สกินเฟด โกนหนวด และบรรยากาศร้านจริงจากรีวิว Google ของลูกค้าทั้ง 5 สาขาในภูเก็ต (บางเทา เชิงทะเล ลากูน่า เทพกระษัตรี)",
  });

  const filteredReviewPhotos =
    selectedBranch === "all"
      ? GOOGLE_REVIEW_PHOTOS
      : GOOGLE_REVIEW_PHOTOS.filter((item) => item.branchId === selectedBranch);

  const activeBranchInfo =
    selectedBranch === "all" ? null : getBranchById(selectedBranch);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrevPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredReviewPhotos.length) % filteredReviewPhotos.length
    );
  }, [filteredReviewPhotos.length]);

  const showNextPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredReviewPhotos.length
    );
  }, [filteredReviewPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrevPhoto();
      if (e.key === "ArrowRight") showNextPhoto();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrevPhoto, showNextPhoto]);

  // รายการผลงานบริการหลัก 8 สไตล์
  const serviceStyles = [
    {
      title: lang === "en" ? "Haircut" : "ตัดผมแต่งทรง",
      alt:
        lang === "en"
          ? "Men's Haircut and Skin Fade at Stefan Master Club Barber Shop Phuket"
          : "ผลงานตัดผมชายและสกินเฟด ร้านตัดผมภูเก็ต Stefan Master Club บางเทา",
      category: "Haircut",
      img: `${import.meta.env.BASE_URL}images/HC.jpg`,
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
      img: `${import.meta.env.BASE_URL}images/lss.jpg`,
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

  const activeLightboxPhoto =
    lightboxIndex !== null ? filteredReviewPhotos[lightboxIndex] : null;
  const activeLightboxBranch = activeLightboxPhoto
    ? getBranchById(activeLightboxPhoto.branchId)
    : null;

  return (
    <div className="text-white min-h-screen py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 vision-glass-subtle text-amber-300 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            <span>★</span>
            <span>
              {lang === "en"
                ? "GOOGLE REVIEWS · ALL 5 BRANCHES IN PHUKET"
                : "ภาพรีวิว Google จริงจากลูกค้า · ครบทั้ง 5 สาขาในภูเก็ต"}
            </span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-white drop-shadow-sm">
            {lang === "en"
              ? "Real Client Photos & Portfolio"
              : "ผลงานจริงจาก Google Reviews ทั้ง 5 สาขา"}
          </h1>
          <p className="text-white/75 text-base sm:text-lg max-w-2xl mx-auto">
            {lang === "en"
              ? "Verified haircut, fade, beard grooming, and shop interior photos shared by real clients across all 5 Stefan Barber Shop locations in Phuket."
              : "รวมภาพผลงานตัดผมจริง สกินเฟด โกนหนวด และบรรยากาศร้านที่ลูกค้าถ่ายรีวิวบน Google Maps จากทั้ง 5 สาขาในภูเก็ต คลิกที่ภาพเพื่อขยายดูได้ครับ"}
          </p>
        </div>

        {/* 5-BRANCH FILTER PILLS (visionOS Segmented Control) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => {
              setSelectedBranch("all");
              setLightboxIndex(null);
            }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
              selectedBranch === "all"
                ? "vision-pill-accent"
                : "vision-pill-glass"
            }`}
          >
            {lang === "en"
              ? `All 5 Branches (${GOOGLE_REVIEW_PHOTOS.length})`
              : `ทั้งหมด 5 สาขา (${GOOGLE_REVIEW_PHOTOS.length})`}
          </button>

          {SHOP_BRANCHES.map((branch) => {
            const count = GOOGLE_REVIEW_PHOTOS.filter(
              (p) => p.branchId === branch.id
            ).length;
            const isActive = selectedBranch === branch.id;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => {
                  setSelectedBranch(branch.id);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isActive ? "vision-pill-accent" : "vision-pill-glass"
                }`}
              >
                {lang === "en" ? branch.shortNameEn : branch.shortNameTh} (
                {count})
              </button>
            );
          })}
        </div>

        {/* SELECTED BRANCH INFO BAR */}
        {activeBranchInfo && (
          <div className="vision-glass rounded-[28px] p-5 sm:p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  {activeBranchInfo.name}
                </h2>
                <span className="vision-glass-subtle text-amber-300 text-xs font-bold px-3 py-0.5 rounded-full">
                  ★ {activeBranchInfo.rating} ({activeBranchInfo.reviewsCount}{" "}
                  {lang === "en" ? "reviews" : "รีวิว"})
                </span>
              </div>
              <p className="text-white/75 text-xs sm:text-sm">
                📍{" "}
                {lang === "en"
                  ? activeBranchInfo.addressEn
                  : activeBranchInfo.addressTh}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={`tel:${activeBranchInfo.tel}`}
                className="vision-pill-glass px-4 py-2 rounded-full text-xs font-semibold"
              >
                📞 {activeBranchInfo.phone}
              </a>
              <a
                href={activeBranchInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vision-pill-accent px-4 py-2 rounded-full text-xs font-bold"
              >
                🗺️ {lang === "en" ? "Open Google Maps ↗" : "ดูบน Google Maps ↗"}
              </a>
            </div>
          </div>
        )}

        {/* GOOGLE REVIEW PHOTOS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
          {filteredReviewPhotos.map((photo, index) => {
            const branch = getBranchById(photo.branchId);
            const imgSrc = `${import.meta.env.BASE_URL}images/reviews/${photo.file}`;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group vision-glass vision-card-hover rounded-[28px] p-3 flex flex-col text-left cursor-pointer"
              >
                <div className="relative h-72 w-full rounded-[20px] overflow-hidden border border-white/15 bg-black/30">
                  <img
                    src={imgSrc}
                    alt={lang === "en" ? photo.altEn : photo.altTh}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <span className="absolute top-3 left-3 vision-glass-strong text-amber-300 text-[11px] font-semibold px-3 py-1 rounded-full">
                    {lang === "en" ? branch.shortNameEn : branch.shortNameTh}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-black/55 backdrop-blur-md border border-white/20 text-white/90 text-[10px] font-medium px-2.5 py-1 rounded-full">
                    ★ {branch.rating} · Google
                  </span>
                </div>
                <div className="px-2 pt-3.5 pb-1 flex flex-col grow justify-between">
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-300 transition leading-snug mb-1.5">
                    {lang === "en" ? photo.titleEn : photo.titleTh}
                  </h3>
                  <p className="text-xs text-white/60">
                    {lang === "en" ? "Photo by" : "ภาพรีวิวโดย"} {photo.reviewer}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* SERVICE STYLES SHOWCASE */}
        <div className="border-t border-white/15 pt-16">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 vision-glass-subtle text-amber-300 px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-3">
              <span>✂️</span>
              <span>{lang === "en" ? "SIGNATURE STYLES" : "สไตล์บริการยอดนิยม"}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              {lang === "en" ? "Signature Services Showcase" : "ตัวอย่างหมวดหมู่บริการ"}
            </h2>
            <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto">
              {lang === "en"
                ? "Explore our core haircut, beard grooming, kids cut, and styling services."
                : "เลือกชมแนวทางบริการตัดผม โกนหนวด ตัดผมเด็ก และเซ็ตทรงของทางร้าน"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceStyles.map((item, index) => (
              <div
                key={index}
                className="group vision-glass vision-card-hover rounded-[28px] p-3 flex flex-col"
              >
                <div className="relative h-60 rounded-[20px] overflow-hidden border border-white/15">
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute top-3 left-3 vision-glass-strong text-amber-300 text-[11px] font-semibold px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <div className="px-2 pt-3.5 pb-1 flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-300 transition">
                    {item.title}
                  </h3>
                  <span className="text-white/45 text-xs">Phuket</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* visionOS FROSTED LIGHTBOX MODAL */}
      {activeLightboxPhoto && activeLightboxBranch && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="vision-glass-strong rounded-[32px] max-w-3xl w-full p-4 sm:p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 min-w-0">
                <span className="vision-glass-subtle text-amber-300 text-xs font-bold px-3 py-1 rounded-full shrink-0">
                  {lang === "en"
                    ? activeLightboxBranch.shortNameEn
                    : activeLightboxBranch.shortNameTh}
                </span>
                <span className="text-xs text-white/65 truncate">
                  {lightboxIndex + 1} / {filteredReviewPhotos.length}
                </span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center transition cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Image Preview */}
            <div className="relative rounded-[22px] overflow-hidden bg-black/50 border border-white/15 flex items-center justify-center max-h-[65vh]">
              <img
                src={`${import.meta.env.BASE_URL}images/reviews/${activeLightboxPhoto.file}`}
                alt={
                  lang === "en"
                    ? activeLightboxPhoto.altEn
                    : activeLightboxPhoto.altTh
                }
                className="max-h-[65vh] w-auto object-contain"
              />

              {filteredReviewPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevPhoto}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full vision-glass-strong text-white text-xl flex items-center justify-center hover:bg-white/25 cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={showNextPhoto}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full vision-glass-strong text-white text-xl flex items-center justify-center hover:bg-white/25 cursor-pointer"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {/* Caption & Google Maps Link */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {lang === "en"
                    ? activeLightboxPhoto.titleEn
                    : activeLightboxPhoto.titleTh}
                </h3>
                <p className="text-xs text-white/65 mt-0.5">
                  ★ {activeLightboxBranch.rating} ·{" "}
                  {lang === "en" ? "Google Review by" : "ภาพรีวิวบน Google โดย"}{" "}
                  {activeLightboxPhoto.reviewer} · {activeLightboxBranch.name}
                </p>
              </div>
              <a
                href={activeLightboxBranch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vision-pill-accent px-4 py-2 rounded-full text-xs font-bold text-center shrink-0"
              >
                🗺️ {lang === "en" ? "View Branch on Maps ↗" : "ดูสาขานี้บน Maps ↗"}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
