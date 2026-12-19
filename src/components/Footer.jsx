import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="px-4 pt-6 pb-20 sm:pb-12">
      <div className="max-w-7xl mx-auto vision-glass rounded-[32px] p-8 sm:p-10 text-white/75">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div className="md:col-span-1">
            <Link to="/" className="flex flex-col text-xl font-black text-white mb-3">
              <span className="text-amber-300">STEFAN MASTER CLUB</span>
              <span className="text-white/55 text-xs font-semibold tracking-widest">PHUKET</span>
            </Link>
            <p className="text-sm leading-relaxed text-white/70">
              {t('brandDesc')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-widest">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-white/75 hover:text-white transition">
                  {t('home')}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/75 hover:text-white transition">
                  {t('services')}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-white/75 hover:text-white transition">
                  {t('gallery')}
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-white/75 hover:text-white transition">
                  {t('bookNow')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/75 hover:text-white transition">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-widest">
              {t('hours')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="text-white/90">{t('satThuHours')}</li>
              <li className="text-amber-300 font-medium">{t('friHours')}</li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-widest">
              {t('contactInfo')}
            </h4>
            <p className="text-sm mb-2.5">
              📞{' '}
              <a href="tel:0802210009" className="text-white/90 hover:text-amber-300 transition font-medium">
                080-221-0009
              </a>
            </p>
            <p className="text-sm leading-relaxed text-white/70">
              📍 {t('address')}
            </p>
          </div>
        </div>

        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/55 gap-3">
          <div>
            &copy; {new Date().getFullYear()} Stefan Master Club Phuket. All rights reserved.
          </div>
          <div>
            <Link
              to="/admin"
              className="vision-pill-glass rounded-full px-3.5 py-1.5 text-white/75 hover:text-white transition inline-flex items-center gap-1.5"
            >
              <span>🔒</span>
              <span>จัดการคิว (Admin)</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
