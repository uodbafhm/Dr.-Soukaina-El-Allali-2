
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DR_NAME, PHONE } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled ? 'py-4 bg-white/95 backdrop-blur-md shadow-xl border-b border-blue-50' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex flex-col text-right group">
          <span className="text-2xl font-black text-blue-950 leading-tight group-hover:text-blue-600 transition-colors">{DR_NAME}</span>
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">عيادة طب الأسنان الحديثة</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          <Link to="/" className={`font-bold transition-all ${location.pathname === '/' ? 'text-blue-700' : 'text-slate-600 hover:text-blue-600'}`}>الرئيسية</Link>
          <Link to="/services" className={`font-bold transition-all ${location.pathname === '/services' ? 'text-blue-700' : 'text-slate-600 hover:text-blue-600'}`}>خدماتنا</Link>
          <Link to="/contact" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 transform active:scale-95">حجز موعد</Link>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <Link to="/contact" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-bold text-sm shadow-md">حجز</Link>
          <a href={`tel:${PHONE}`} className="text-blue-700 font-black text-lg bg-blue-50 w-10 h-10 flex items-center justify-center rounded-full" dir="ltr">📞</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
