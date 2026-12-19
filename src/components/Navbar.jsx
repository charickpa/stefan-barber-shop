import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, toggleLanguage, t } = useLanguage();
  const location = useLocation();

  const navLinks = [
    { path: "/", label: t("home") },
    { path: "/services", label: t("services") },
    { path: "/gallery", label: t("gallery") },
    { path: "/booking", label: t("booking") },
    { path: "/contact", label: t("contact") },
  ];

  return (
    <header className="sticky top-3 sm:top-4 z-50 px-3 sm:px-6">
      <nav className="max-w-6xl mx-auto vision-glass-strong rounded-full px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setIsOpen(false)}
        >
          <span className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-sm shadow-inner">
            💈
          </span>
          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg font-bold tracking-wide text-white group-hover:text-amber-300 transition">
              STEFAN BARBER
            </span>
            <span className="hidden lg:inline-block text-[10px] tracking-[0.2em] text-white/60 uppercase border-l border-white/20 pl-2">
              MASTER CLUB PHUKET
            </span>
          </div>
        </Link>

        {/* DESKTOP MENU (visionOS Segmented Glass Pills) */}
        <div className="hidden md:flex items-center gap-1.5 bg-black/20 border border-white/10 rounded-full p-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white/22 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
                    : "text-white/75 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* DESKTOP ACTIONS */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={toggleLanguage}
            className="vision-pill-glass rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
            title={lang === "en" ? "เปลี่ยนเป็นภาษาไทย" : "Switch to English"}
          >
            {lang === "en" ? "TH" : "EN"}
          </button>

          <Link
            to="/booking"
            className="vision-pill-accent rounded-full px-4 py-2 text-xs font-bold tracking-wide"
          >
            {t("bookNow")}
          </Link>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleLanguage}
            className="vision-pill-glass rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer"
          >
            {lang === "en" ? "TH" : "EN"}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="w-9 h-9 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
              {isOpen ? (
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z"
                />
              ) : (
                <path
                  fillRule="evenodd"
                  d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* MOBILE FLOATING GLASS SHEET */}
      {isOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2.5 vision-glass-strong rounded-[28px] p-4 space-y-1.5">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-2xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-white/20 text-white border border-white/25"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              to="/booking"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center vision-pill-accent font-bold py-3 rounded-full text-sm"
            >
              {t("bookNow")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
