
import React from 'react';
import { Link } from 'react-router-dom';
import { DR_NAME, PHONE, INSTAGRAM_DIRECT_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020617] text-white pt-20 pb-10 overflow-hidden relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Logo & Intro */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-black mb-6 text-white">{DR_NAME}</h3>
            <p className="text-slate-400 text-lg font-medium max-w-sm leading-relaxed">
              عيادة متخصصة في طب الأسنان الحديث بتطوان، نسعى دائماً لتقديم أفضل الحلول العلاجية والتجميلية لابتسامة تدوم.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col">
            <h4 className="text-orange-500 font-black uppercase tracking-widest text-sm mb-8 border-r-4 border-orange-500 pr-3">روابط سريعة</h4>
            <ul className="space-y-4 font-bold text-slate-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors block">الرئيسية</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors block">خدماتنا</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors block">احجز موعد</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col">
            <h4 className="text-orange-500 font-black uppercase tracking-widest text-sm mb-8 border-r-4 border-orange-500 pr-3">تواصل معنا</h4>
            <div className="space-y-4 font-bold text-slate-300">
              <p className="flex items-center gap-2">
                <span>📍</span>
                <span>تطوان، المغرب</span>
              </p>
              <p className="flex items-center gap-2 whitespace-nowrap" dir="ltr">
                <span>📞</span>
                <a href={`tel:${PHONE}`} className="hover:text-white transition-colors">{PHONE}</a>
              </p>
              <a 
                href={INSTAGRAM_DIRECT_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-orange-500 hover:text-orange-400 flex items-center gap-2 transition-all group"
              >
                <span>📸</span>
                <span className="group-hover:underline">انضم لنا على إنستغرام</span>
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 font-bold text-xs">
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()} {DR_NAME}
          </p>
          <div className="flex gap-6 text-slate-600 font-bold text-xs uppercase tracking-widest">
            <span>Tetouan, Morocco</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
