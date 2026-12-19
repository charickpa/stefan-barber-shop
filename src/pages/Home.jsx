import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { usePageSEO } from "../hooks/usePageSEO";
import BookingSection from "../components/BookingSection";
import {
  GOOGLE_REVIEW_PHOTOS,
  getBranchById,
} from "../data/branchesAndReviews";

// AnimatedCounter Component
function AnimatedCounter({ end, decimals = 0, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      const currentCount = progress * end;
      setCount(currentCount);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return (
    <span>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Home() {
  const { lang, t } = useLanguage();

  usePageSEO({
    title:
      lang === "en"
        ? "Stefan Master Club | Best Barber Shop in Phuket (Bangtao & Surin Haircut)"
        : "ร้านตัดผมภูเก็ต Stefan Master Club | ตัดผมชาย บาร์เบอร์บางเทา Phuket Barber Shop",
    description:
      lang === "en"
        ? "Premium men's barber shop in Bangtao, Surin & Cherngtalay, Phuket. Expert skin fades, Afro hair, hot towel beard trim, and online booking. 4.9★ Google Rating."
        : "Stefan Master Club ร้านตัดผมภูเก็ต ตัดผมชายในภูเก็ต ย่านหาดบางเทา สุรินทร์ เชิงทะเล บริการตัดผมสกินเฟด (Skin Fade) ผมแอฟโร โกนหนวดผ้าร้อน ทำสีผม โดยช่างมืออาชีพ รีวิว 4.9 ดาว จองคิวออนไลน์ได้ทันที",
  });

  // คำถามที่พบบ่อย (ตรงกับ FAQPage Schema ใน index.html)
  const faqItems = [
    {
      q_th: "ร้านตัดผม Stefan Master Club ภูเก็ต ตั้งอยู่ที่ไหน?",
      a_th: "ร้านตั้งอยู่ที่ 322 หมู่ 2 ถนนศรีสุนทร หาดบางเทา ตำบลเชิงทะเล อำเภอถลาง จังหวัดภูเก็ต 83110 เดินทางสะดวกจากหาดบางเทา หาดสุรินทร์ ลากูน่า และโซนเชิงทะเล",
      q_en: "Where is Stefan Master Club Barber Shop located in Phuket?",
      a_en: "We are located at 322 Moo 2, Srisoontorn Road, Bangtao Beach, Cherngtalay, Thalang, Phuket 83110—conveniently accessible from Bangtao, Surin Beach, Laguna, and Cherngtalay.",
    },
    {
      q_th: "ตัดผมในภูเก็ตที่ Stefan Master Club ราคาเท่าไหร่?",
      a_th: "บริการตัดผมชายเริ่มต้น 700 บาท, ตัดผมพร้อมสระ 900 บาท, โกนหนวดและตกแต่งเครา 300 บาท, แพ็กเกจตัดผม+แต่งเครา 1,000 บาท, ตัดผมเด็ก 500 บาท และทำสีผม/ไฮไลท์เริ่มต้น 2,500 บาท",
      q_en: "How much does a haircut cost at Stefan Master Club Phuket?",
      a_en: "Men's haircuts start at 700 THB, Haircut + Wash is 900 THB, Beard Grooming is 300 THB, Haircut & Beard Combo is 1,000 THB, Kids Haircut is 500 THB, and Hair Color/Highlights start at 2,500 THB.",
    },
    {
      q_th: "ร้านเปิดบริการวันไหนและเวลาใดบ้าง?",
      a_th: "เปิดบริการทุกวัน โดยวันเสาร์ถึงวันพฤหัสบดี เปิด 10:00 - 19:00 น. และวันศุกร์ เปิด 14:00 - 19:00 น.",
      q_en: "What are your opening hours?",
      a_en: "We are open daily: Saturday to Thursday from 10:00 AM - 7:00 PM, and Friday from 2:00 PM - 7:00 PM.",
    },
    {
      q_th: "ต้องจองคิวล่วงหน้าไหม หรือสามารถ Walk-in เข้ามาตัดผมได้เลย?",
      a_th: "สามารถจองคิวออนไลน์ผ่านหน้าเว็บไซต์ได้ตลอด 24 ชั่วโมง หรือโทรจองที่ 080-221-0009 เพื่อเลือกช่างและเวลาที่สะดวก และทางร้านยังยินดีต้อนรับลูกค้า Walk-in ด้วยครับ",
      q_en: "Do I need an appointment or do you accept walk-ins?",
      a_en: "You can easily book online 24/7 right on our website or call 080-221-0009 to reserve your preferred barber and time slot. Walk-in clients are also welcome!",
    },
    {
      q_th: "รับตัดผมทรง Skin Fade, ผมแอฟโร (Afro Hair) หรือผมยาวไหม?",
      a_th: "รับครับ ช่างของ Stefan Master Club มีประสบการณ์กว่า 10 ปี เชี่ยวชาญทั้งทรง Skin Fade, ผมแอฟโร (Afro Hair), ตัดผมยาวด้วยกรรไกร, โกนหนวดผ้าร้อน และเซ็ตทรงทุกสไตล์",
      q_en: "Do you specialize in Skin Fades, Afro Hair, and Scissor Cuts?",
      a_en: "Yes! Our barbers have over 10 years of experience specializing in sharp Skin Fades, Afro Hair, long hair scissor cuts, hot towel shaves, and modern grooming.",
    },
  ];

  const serviceAreas = [
    { th: "หาดบางเทา", en: "Bangtao Beach" },
    { th: "หาดสุรินทร์", en: "Surin Beach" },
    { th: "เชิงทะเล", en: "Cherngtalay" },
    { th: "ลากูน่า ภูเก็ต", en: "Laguna Phuket" },
    { th: "อ.ถลาง", en: "Thalang" },
    { th: "ภูเก็ต", en: "Phuket" },
  ];

  // ข้อมูลรีวิว Google Maps จริงจากลูกค้า (ครบทั้ง 12 รีวิว)
  const googleReviews = [
    {
      name: "Waseem Mir",
      badge: "Local Resident",
      rating: 5,
      date: "3 weeks ago",
      text_th:
        "สเตฟานเป็นช่างตัดผมที่ดีที่สุดคนหนึ่งในภูเก็ต ผมอาศัยอยู่ภูเก็ตมา 10 ปีแล้ว และเขาคือช่างตัดผมที่ดีที่สุดเท่าที่เคยเจอมา ขอแนะนำอย่างยิ่งครับ!",
      text_en:
        "Stefan is one of the best barbers in Phuket. I've lived in Phuket for 10 years and he is the best barber I've ever had. Highly recommended!",
    },
    {
      name: "Natalie",
      badge: "Local Guide · 5 Photos",
      rating: 5,
      date: "3 months ago",
      text_th:
        "เป็นการตัดผมที่ดีที่สุดเท่าที่สามีและฉันเคยทำมา! ช่างมีความเป็นมืออาชีพ เอาใจใส่มาก ขอแนะนำร้านนี้ทั้งสำหรับผู้ชายและผู้หญิงเลยค่ะ",
      text_en:
        "Honestly the best haircut my husband and I have ever had! The barber was extremely professional and attentive. Highly recommended for both men and women!",
    },
    {
      name: "Christian Brousseau",
      badge: "Local Guide · 18 Reviews",
      rating: 5,
      date: "3 months ago",
      text_th:
        "ประทับใจมากครับ ทรงผมสวยสมบูรณ์แบบ บรรยากาศอบอุ่น และสัมผัสได้ถึงฝีมือและความใส่ใจในรายละเอียด แนะนำ 100%!",
      text_en:
        "Very impressed! Perfect haircut, warm atmosphere, and you can feel the craftsmanship and attention to detail. 100% recommended!",
    },
    {
      name: "Zyrax 843",
      badge: "Local Guide · Afro Hair Specialist",
      rating: 5,
      date: "Google Review",
      text_th:
        "ผมค่อนข้างพิถีพิถันเพราะผมหนา (ผมแอฟโร) ขอให้ตัด Skin Fade และโกนหนวด ช่างทำออกมาได้อย่างสมบูรณ์แบบและใส่ใจรายละเอียดมาก",
      text_en:
        "I'm very particular as I have thick Afro hair. Asked for a skin fade and clean shave—he executed it perfectly with great attention to detail.",
    },
    {
      name: "Илья Фомичев",
      badge: "Regular Customer (3 Years)",
      rating: 5,
      date: "4 weeks ago",
      text_th:
        "ผมตัดผมกับสเตฟานมา 3 ปีแล้ว เขาคือช่างตัดผมที่ดีที่สุดในย่านบางเทา/สุรินทร์อย่างไม่ต้องสงสัย ยินดีด้วยกับการเปิดร้านใหม่ครับ!",
      text_en:
        "I've been going to Stefan for 3 years. He is without a doubt the best barber in the Bangtao/Surin area. Congrats on the new shop!",
    },
    {
      name: "vikram ratiya",
      badge: "Verified Reviewer",
      rating: 5,
      date: "Google Review",
      text_th:
        "ได้ทรงผมที่ยอดเยี่ยมจากช่างซัน! บริการเป็นมืออาชีพ เป็นกันเอง และใส่ใจในรายละเอียด สถานที่สะอาด สบาย ตรงตามที่ต้องการเลยครับ",
      text_en:
        "Got a great haircut from barber Sun! Professional, friendly, and paid great attention to detail. Clean space and exactly what I wanted.",
    },
    {
      name: "Rene R",
      badge: "Local Guide · 169 Reviews",
      rating: 5,
      date: "Google Review",
      text_th:
        "ช่างตัดผมอัธยาศัยดี ใส่ใจรายละเอียดมาก ใจเย็นและไม่หวั่นไหวแม้มีลูกค้ารอคิวเยอะ ประทับใจทุกครั้งที่มาตัด ตัดมาหลายปีแล้วและจะมาอีกแน่นอน",
      text_en:
        "Very friendly barber with great attention to detail. Patient and calm even with a queue. Happy every time, been coming for years and will return!",
    },
    {
      name: "Reace Bliss",
      badge: "Local Guide · 15 Reviews",
      rating: 5,
      date: "Google Review",
      text_th:
        "โชคดีที่เดินเข้ามาใช้งานได้เลยโดยไม่ต้องนัด สเตฟานตัดผมได้ยอดเยี่ยมมาก รู้จริงเรื่องตัดผม ทรงเฟดสวยเนี๊ยบ นิสัยดี น่ารักมากครับ!",
      text_en:
        "Lucky to walk in without booking! Stefan did an amazing job, knows exactly what he's doing. Perfect fade and super friendly guy!",
    },
    {
      name: "Troy Czabania",
      badge: "Local Guide · 24 Reviews",
      rating: 5,
      date: "Google Review",
      text_th:
        "บริการดีเยี่ยม เข้าใจทรงผมที่ต้องการชัดเจน ร้านสะอาด ช่างเป็นกันเอง ราคาสมเหตุสมผลมากครับ",
      text_en:
        "Excellent barbershop that clearly understood what I wanted. Clean shop, friendly barbers, and very fair prices!",
    },
    {
      name: "Kemal Muhsin ŞAHİN",
      badge: "Verified Reviewer",
      rating: 5,
      date: "Google Review",
      text_th:
        "เพื่อนของฉันชื่อซันเป็นคนโกนหนวดให้ ทุกอย่างดีมาก บริการดีและสุภาพมาก สถานที่สะอาด จะกลับมาอีกแน่นอนครับ",
      text_en:
        "My friend Sun did my shave. Everything was great, very polite and polite service. Clean space, definitely coming back!",
    },
    {
      name: "Philemon",
      badge: "Verified Reviewer",
      rating: 5,
      date: "Google Review",
      text_th:
        "พี่น้องชาวแอฟริกันของฉัน ที่นี่คือที่ที่เหมาะสมถ้าคุณกำลังมองหาร้านตัดผมที่ให้ทรงผมสวยเป๊ะ ✊🏿❤️",
      text_en:
        "To my African brothers, this is the right place if you're looking for a fresh and proper haircut! ✊🏿❤️",
    },
    {
      name: "ALEX YUTSKOVSKIY DE RECC",
      badge: "Local Guide · 134 Reviews",
      rating: 5,
      date: "Regular Customer",
      text_th:
        "สเตฟานเป็นร้านตัดผมชื่อดังในท้องถิ่น ผมมาโกนหัวและเคราที่ร้านสัปดาห์ละครั้ง เกือบ 2 ปีแล้วครับ 🫶🏻",
      text_en:
        "Stefan is a well-known local barber. I've been coming here weekly for head and beard shaves for almost 2 years! 🫶🏻",
    },
  ];

  return (
    <div className="text-white min-h-screen">
      {/* 1. HERO SECTION (Apple visionOS Spatial Hero Window) */}
      <section className="relative pt-10 sm:pt-16 pb-10 px-4 flex flex-col items-center justify-center">
        <div className="max-w-5xl w-full mx-auto vision-glass rounded-[36px] px-6 py-12 sm:px-14 sm:py-16 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 vision-glass-subtle text-amber-300 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-6">
            <span>✨</span>
            <span>
              {lang === "en"
                ? "Premium Barber Shop in Phuket · Bangtao & Surin"
                : "ร้านตัดผมชายพรีเมียมในภูเก็ต · ย่านหาดบางเทา & สุรินทร์"}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.12] text-white drop-shadow-sm">
            {lang === "en" ? (
              <>
                Best Barber Shop in Phuket <br />
                <span className="text-amber-300">
                  Crafted For Perfection
                </span>
              </>
            ) : (
              <>
                ร้านตัดผมภูเก็ต ระดับพรีเมียม <br />
                <span className="text-amber-300">
                  Stefan Master Club
                </span>
              </>
            )}
          </h1>

          <p className="text-white/80 text-base sm:text-lg max-w-2xl mb-9 leading-relaxed">
            {lang === "en"
              ? "Top-rated men's haircut in Phuket (Bangtao, Surin & Cherngtalay). Specializing in Skin Fades, Afro Hair, Beard Trim, and Classic Cuts with master barbers."
              : "บริการตัดผมชายในภูเก็ต ย่านบางเทา สุรินทร์ เชิงทะเล และลากูน่า เชี่ยวชาญทรง Skin Fade, ผมแอฟโร (Afro Hair), โกนหนวดผ้าร้อน และเซ็ตทรงโดยช่างมืออาชีพ"}
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto">
            <a
              href="#booking"
              className="vision-pill-accent font-bold px-8 py-4 rounded-full text-center text-sm sm:text-base tracking-wide cursor-pointer"
            >
              {lang === "en" ? "Book Appointment Now" : "จองคิวตัดผมทันที"}
            </a>
            <Link
              to="/services"
              className="vision-pill-glass font-semibold px-8 py-4 rounded-full text-center text-sm sm:text-base tracking-wide"
            >
              {lang === "en" ? "View Services & Prices" : "ดูบริการและราคา"}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. STATS WIDGET DOCK (visionOS Spatial Pill Strip) */}
      <section className="px-4 py-4">
        <div className="max-w-5xl mx-auto vision-glass rounded-[28px] p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:divide-x md:divide-white/15">
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-amber-300 mb-1">
              <AnimatedCounter end={10} suffix="+" />
            </div>
            <div className="text-white/70 text-xs sm:text-sm">
              {lang === "en" ? "Years Experience" : "ปีแห่งประสบการณ์"}
            </div>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl font-bold text-amber-300 mb-1">
              <AnimatedCounter end={4.9} decimals={1} suffix=" ★" />
            </div>
            <div className="text-white/70 text-xs sm:text-sm">
              {lang === "en" ? "Google Rating" : "คะแนนรีวิว Google"}
            </div>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl font-bold text-amber-300 mb-1">
              <AnimatedCounter end={100} suffix="%" />
            </div>
            <div className="text-white/70 text-xs sm:text-sm">
              {lang === "en" ? "Satisfaction Rate" : "ความพึงพอใจลูกค้า"}
            </div>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl font-bold text-amber-300 mb-1">
              <AnimatedCounter end={5} />
            </div>
            <div className="text-white/70 text-xs sm:text-sm">
              {lang === "en" ? "Locations in Phuket" : "สาขาในภูเก็ต"}
            </div>
          </div>
        </div>
      </section>

      {/* 3. HIGHLIGHT SERVICES */}
      <section className="py-16 sm:py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-white drop-shadow-sm">
            {lang === "en" ? "Featured Services" : "บริการยอดนิยม"}
          </h2>
          <p className="text-white/75 text-sm sm:text-base">
            {lang === "en"
              ? "Tailored haircut & grooming services for gentlemen"
              : "เลือกสรรบริการตัดผมและดูแลลุคที่เหมาะกับคุณ"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="vision-glass vision-card-hover p-7 sm:p-8 rounded-[28px] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-2xl mb-5">
                ✂️
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">
                {lang === "en" ? "Haircut & Skin Fade" : "ตัดผม & สกินเฟด"}
              </h3>
              <p className="text-white/75 text-sm mb-6 leading-relaxed">
                {lang === "en"
                  ? "Precision haircutting, sharp skin fades, and personalized styling."
                  : "ตัดแต่งทรงผม สกินเฟดไล่ระดับอย่างประณีต เหมาะกับทุกสภาพผม"}
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/15">
              <span className="vision-glass-subtle text-amber-300 font-bold text-sm px-3.5 py-1 rounded-full">
                ฿700
              </span>
              <a href="#booking" className="text-xs font-semibold text-white/80 hover:text-amber-300 transition">
                {lang === "en" ? "Book →" : "จองเลย →"}
              </a>
            </div>
          </div>

          <div className="vision-glass vision-card-hover p-7 sm:p-8 rounded-[28px] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-sky-400/20 border border-sky-300/40 flex items-center justify-center text-2xl mb-5">
                🪒
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">
                {lang === "en"
                  ? "Beard Trim & Hot Towel"
                  : "โกนและจัดแต่งเครา + ผ้าหน้าร้อน"}
              </h3>
              <p className="text-white/75 text-sm mb-6 leading-relaxed">
                {lang === "en"
                  ? "Full beard shaping, straight razor outline, and relaxing hot towel treatment."
                  : "โกนและเล็มเคราเนี๊ยบๆ พร้อมบริการประคบผ้าหน้าร้อนผ่อนคลาย"}
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/15">
              <span className="vision-glass-subtle text-amber-300 font-bold text-sm px-3.5 py-1 rounded-full">
                ฿500
              </span>
              <a href="#booking" className="text-xs font-semibold text-white/80 hover:text-amber-300 transition">
                {lang === "en" ? "Book →" : "จองเลย →"}
              </a>
            </div>
          </div>

          <div className="vision-glass vision-card-hover p-7 sm:p-8 rounded-[28px] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-emerald-400/20 border border-emerald-300/40 flex items-center justify-center text-2xl mb-5">
                👑
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">
                {lang === "en"
                  ? "Afro Hair Specialist"
                  : "ผู้เชี่ยวชาญผมแอฟโร (Afro Hair)"}
              </h3>
              <p className="text-white/75 text-sm mb-6 leading-relaxed">
                {lang === "en"
                  ? "Expert care for thick Afro hair, sharp lineups, and crisp fades."
                  : "เชี่ยวชาญการตัดผมแอฟโรโดยเฉพาะ ตัดขอบคมชัด ไล่ทรงสวยสมบูรณ์แบบ"}
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/15">
              <span className="vision-glass-subtle text-amber-300 font-bold text-sm px-3.5 py-1 rounded-full">
                ฿800
              </span>
              <a href="#booking" className="text-xs font-semibold text-white/80 hover:text-amber-300 transition">
                {lang === "en" ? "Book →" : "จองเลย →"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GOOGLE REVIEWS SECTION */}
      <section className="py-16 sm:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center mb-10">
          <div className="inline-flex items-center gap-2 vision-glass-strong px-5 py-2 rounded-full mb-5">
            <span className="text-amber-300 text-base">★★★★★</span>
            <span className="text-white font-semibold text-sm">
              4.9 / 5.0 on Google Maps
            </span>
            <span className="text-white/60 text-xs">| 12 Real Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-white drop-shadow-sm">
            {lang === "en"
              ? "What Our Clients Say"
              : "เสียงตอบรับจากลูกค้าจริง"}
          </h2>
          <p className="text-white/75 text-sm sm:text-base max-w-2xl mx-auto">
            {lang === "en"
              ? "Hover or touch to pause and click any review to view on Google Maps."
              : "นำเมาส์วางหรือแตะเพื่อหยุดอ่าน และกดที่รีวิวเพื่อดูบน Google Maps ได้เลย"}
          </p>
        </div>

        {/* MARQUEE CONTAINER WITH SEAMLESS EDGE MASK */}
        <div
          className="relative w-full overflow-hidden py-4 marquee-container"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          {/* MARQUEE TRACK */}
          <div className="flex w-max animate-marquee">
            {[...googleReviews, ...googleReviews].map((rev, i) => (
              <a
                key={i}
                href="https://www.google.com/search?q=stefan+barber+shop+phuket"
                target="_blank"
                rel="noopener noreferrer"
                className="w-[300px] sm:w-[360px] vision-glass vision-card-hover p-6 rounded-[28px] flex flex-col justify-between mx-3 shrink-0 cursor-pointer block group/card"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-amber-300 text-sm tracking-widest">
                      {"★".repeat(rev.rating)}
                    </div>
                    <span className="text-[10px] font-semibold text-white/80 bg-white/12 group-hover/card:bg-amber-400 group-hover/card:text-zinc-950 transition px-2.5 py-1 rounded-full">
                      Google Maps ↗
                    </span>
                  </div>

                  <p className="text-white/85 text-sm leading-relaxed mb-6 font-light italic line-clamp-4">
                    "{lang === "en" ? rev.text_en : rev.text_th}"
                  </p>
                </div>

                <div className="border-t border-white/15 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-sm group-hover/card:text-amber-300 transition">
                      {rev.name}
                    </h4>
                    <p className="text-white/60 text-xs">{rev.badge}</p>
                  </div>
                  <span className="text-white/50 text-xs">{rev.date}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ภาพจริงจาก Google Reviews ทั้ง 5 สาขา (Highlight 1 ภาพต่อสาขา) */}
        <div className="max-w-7xl mx-auto px-4 mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 vision-glass-subtle text-amber-300 text-xs font-semibold px-3.5 py-1 rounded-full mb-2">
                <span>📸</span>
                <span>
                  {lang === "en"
                    ? "VERIFIED PHOTOS · 5 BRANCHES"
                    : "ภาพรีวิวจริง · ครบทั้ง 5 สาขา"}
                </span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {lang === "en"
                  ? "Real Google Review Photos Across All 5 Branches"
                  : "ภาพผลงานจริงจาก Google Reviews ทั้ง 5 สาขาในภูเก็ต"}
              </h3>
            </div>
            <Link
              to="/gallery"
              className="vision-pill-accent px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-center shrink-0"
            >
              {lang === "en"
                ? `View All ${GOOGLE_REVIEW_PHOTOS.length} Photos →`
                : `ดูภาพรีวิวทั้งหมด (${GOOGLE_REVIEW_PHOTOS.length} ภาพ) →`}
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {GOOGLE_REVIEW_PHOTOS.filter((p) => p.featured).map((photo) => {
              const branch = getBranchById(photo.branchId);
              return (
                <Link
                  key={photo.id}
                  to="/gallery"
                  className="group vision-glass vision-card-hover rounded-[24px] p-2.5 flex flex-col"
                >
                  <div className="relative h-48 sm:h-56 rounded-[18px] overflow-hidden border border-white/15">
                    <img
                      src={`${import.meta.env.BASE_URL}images/reviews/${photo.file}`}
                      alt={lang === "en" ? photo.altEn : photo.altTh}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[11px] font-bold text-amber-300 truncate">
                      {lang === "en" ? branch.shortNameEn : branch.shortNameTh}
                    </span>
                  </div>
                  <div className="px-1.5 pt-2.5 pb-0.5">
                    <p className="text-xs font-semibold text-white line-clamp-1 group-hover:text-amber-300 transition">
                      {lang === "en" ? photo.titleEn : photo.titleTh}
                    </p>
                    <p className="text-[11px] text-white/55 mt-0.5 truncate">
                      ★ {branch.rating} · {photo.reviewer}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* ปุ่มดูรีวิวทั้งหมดด้านล่าง */}
        <div className="text-center mt-10">
          <a
            href="https://www.google.com/search?q=stefan+barber+shop+phuket"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 vision-pill-glass px-6 py-3 rounded-full text-sm font-semibold"
          >
            <span>📍</span>
            <span>
              {lang === "en"
                ? "View All 5 Branches & Reviews on Google"
                : "ดูทั้ง 5 สาขาและรีวิวทั้งหมดบน Google"}
            </span>
          </a>
        </div>
      </section>

      {/* 5. ONLINE BOOKING SECTION */}
      <BookingSection />

      {/* 6. ABOUT & LOCAL SERVICE AREAS (LOCAL SEO SECTION) */}
      <section className="py-16 sm:py-20 px-4 max-w-6xl mx-auto">
        <div className="vision-glass rounded-[36px] p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 vision-glass-subtle text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4">
              <span>✦</span>
              <span>
                {lang === "en" ? "Why Choose Us in Phuket" : "ทำไมต้องตัดผมที่ Stefan Master Club ภูเก็ต"}
              </span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-snug text-white">
              {lang === "en"
                ? "Trusted Barber Shop in Bangtao, Surin & Cherngtalay"
                : "ร้านตัดผมชายในภูเก็ตที่ลูกค้าไว้วางใจกว่า 10 ปี"}
            </h2>
            <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-6">
              {lang === "en"
                ? "Whether you live in Phuket or are visiting Bangtao, Surin, or Laguna, Stefan Master Club delivers sharp Skin Fades, Afro hair styling, scissor cuts, and hot towel beard grooming in a clean, welcoming shop on Srisoontorn Road."
                : "ไม่ว่าคุณจะมองหาร้านตัดผมภูเก็ตสำหรับตัดทรงสกินเฟด (Skin Fade) ตัดผมสไตล์คลาสสิก ผมแอฟโร โกนหนวดผ้าร้อน หรือทำสีผม ทีมช่างของ Stefan Master Club พร้อมดูแลด้วยอุปกรณ์สะอาดผ่านการฆ่าเชื้อและผลิตภัณฑ์เกรดพรีเมียม เดินทางง่ายใจกลางย่านบางเทา-เชิงทะเล"}
            </p>
            <div className="flex flex-wrap gap-2">
              {serviceAreas.map((area, idx) => (
                <span
                  key={idx}
                  className="vision-glass-subtle text-white/90 text-xs font-medium px-3.5 py-1.5 rounded-full"
                >
                  📍 {lang === "en" ? area.en : `${area.th} (${area.en})`}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="vision-glass-subtle rounded-[24px] p-6">
              <div className="w-10 h-10 rounded-full bg-amber-400/20 border border-amber-300/35 flex items-center justify-center text-xl mb-3">
                💈
              </div>
              <h3 className="font-bold text-white mb-2">{t("proBarbers")}</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {t("proBarbersDesc")}
              </p>
            </div>
            <div className="vision-glass-subtle rounded-[24px] p-6">
              <div className="w-10 h-10 rounded-full bg-sky-400/20 border border-sky-300/35 flex items-center justify-center text-xl mb-3">
                🧴
              </div>
              <h3 className="font-bold text-white mb-2">{t("qualityProducts")}</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {t("qualityProductsDesc")}
              </p>
            </div>
            <div className="vision-glass-subtle rounded-[24px] p-6 sm:col-span-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="font-bold text-amber-300 text-xs uppercase tracking-widest mb-1.5">
                    📍 {lang === "en" ? "Shop Address & Hours" : "ที่ตั้งร้านและเวลาเปิดทำการ"}
                  </h3>
                  <p className="text-white/90 text-sm">{t("address")}</p>
                  <p className="text-white/65 text-xs mt-1">
                    {t("satThuHours")} · {t("friHours")}
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="shrink-0 vision-pill-glass font-semibold px-4 py-2.5 rounded-full text-xs text-center"
                >
                  {lang === "en" ? "View Map →" : "ดูแผนที่ร้าน →"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION (MATCHES FAQPAGE SCHEMA FOR GOOGLE RICH RESULTS) */}
      <section className="py-16 sm:py-20 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-white drop-shadow-sm">
            {t("faqTitle")}
          </h2>
          <p className="text-white/75 text-sm sm:text-base">
            {t("faqSub")}
          </p>
        </div>

        <div className="space-y-3.5">
          {faqItems.map((item, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group vision-glass rounded-[24px] p-5 sm:p-6 open:bg-white/14 transition"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-white text-base">
                <span>{lang === "en" ? item.q_en : item.q_th}</span>
                <span className="w-7 h-7 rounded-full bg-white/12 border border-white/20 flex items-center justify-center text-amber-300 text-lg font-normal transition-transform duration-200 group-open:rotate-45 shrink-0">
                  +
                </span>
              </summary>
              <p className="text-white/80 text-sm leading-relaxed mt-3.5 pt-3.5 border-t border-white/15">
                {lang === "en" ? item.a_en : item.a_th}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 8. CALL TO ACTION (CTA) SECTION */}
      <section className="py-14 sm:py-20 px-4 max-w-5xl mx-auto text-center">
        <div className="vision-glass-strong p-10 sm:p-16 rounded-[36px] relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-white">
              {lang === "en"
                ? "Ready For Your Fresh Cut?"
                : "พร้อมเปลี่ยนลุคใหม่ให้มั่นใจยิ่งขึ้น?"}
            </h2>
            <p className="text-white/75 text-base sm:text-lg mb-8 max-w-xl mx-auto">
              {lang === "en"
                ? "Book your slot today and experience the best barbering in Bangtao & Surin."
                : "จองคิวออนไลน์ล่วงหน้าได้ง่ายๆ ไม่ต้องรอนาน ร้านสะอาด บรรยากาศเป็นกันเอง"}
            </p>
            <a
              href="#booking"
              className="inline-block vision-pill-accent font-bold px-10 py-4 rounded-full text-base sm:text-lg cursor-pointer"
            >
              {lang === "en" ? "Book Appointment" : "จองคิวตัดผมตอนนี้"}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
