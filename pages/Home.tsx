
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, DR_NAME, PHONE } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="relative">
      {/* Premium Hero Section */}
      <section className="relative min-h-[95vh] flex items-center pt-24 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 hidden lg:block -skew-x-12 translate-x-32"></div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="text-right">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 text-xs font-black rounded-full mb-6 tracking-widest">
              التميز في طب الأسنان الحديث 🦷
            </span>
            <h1 className="text-5xl lg:text-8xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter">
              ابتسامة <br/> <span className="text-blue-600">مثالية</span> تجدد <br/> ثقتك بنفسك
            </h1>
            <p className="text-xl text-slate-500 mb-10 max-w-xl leading-relaxed font-medium">
              عيادة {DR_NAME} بتطوان توفر لكم أحدث الحلول الرقمية لتجميل وعلاج الأسنان في أجواء من الراحة والاحترافية.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                to="/contact" 
                className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 text-center transform hover:-translate-y-1 active:scale-95"
              >
                احجز موعدك الآن
              </Link>
              <Link 
                to="/services" 
                className="bg-slate-100 text-slate-800 px-12 py-5 rounded-2xl font-black text-xl hover:bg-slate-200 transition-all text-center"
              >
                عرض خدماتنا
              </Link>
            </div>
            
            <div className="mt-16 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => <img key={i} className="w-10 h-10 rounded-full border-2 border-white object-cover" src={`https://i.pravatar.cc/150?u=${i+10}`} alt="Patient" />)}
              </div>
              <p className="text-sm font-bold text-slate-500">انضم لأكثر من <span className="text-blue-600 font-black">500+</span> مريض سعيد بتطوان</p>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-10 bg-blue-100 rounded-full blur-[100px] opacity-40 group-hover:opacity-60 transition-all"></div>
            <div className="relative rounded-[4rem] overflow-hidden shadow-2xl border-[15px] border-white">
              <img 
                src="https://images.pexels.com/photos/3845729/pexels-photo-3845729.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Clinic Professional"
                className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute top-10 right-10 bg-white/90 backdrop-blur-md px-6 py-4 rounded-3xl shadow-xl border border-white/50 animate-float">
                <p className="text-blue-600 text-2xl font-black">33+</p>
                <p className="text-slate-600 text-xs font-bold">تقييم ممتاز على Google</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Features */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
          <div className="p-8">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-black text-slate-900 mb-2">خبرة واسعة</h3>
            <p className="text-slate-500 font-bold">سنوات من الخبرة في تجميل الأسنان</p>
          </div>
          <div className="p-8 border-x border-slate-200">
            <div className="text-4xl mb-4">🔬</div>
            <h3 className="text-xl font-black text-slate-900 mb-2">أحدث التقنيات</h3>
            <p className="text-slate-500 font-bold">تجهيزات رقمية متطورة للدقة القصوى</p>
          </div>
          <div className="p-8">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-black text-slate-900 mb-2">رعاية شخصية</h3>
            <p className="text-slate-500 font-bold">خطة علاجية مخصصة لكل مريض</p>
          </div>
        </div>
      </section>

      {/* Services Showcase - Using User's provided structure */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div className="text-right">
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">تخصصات العيادة</h2>
              <div className="h-2 w-24 bg-blue-600 rounded-full"></div>
            </div>
            <Link to="/services" className="text-blue-600 font-black hover:underline hidden md:block">عرض جميع الخدمات ←</Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((s) => (
              <div key={s.id} className="group bg-white rounded-[3rem] border border-slate-100 hover:border-blue-100 p-8 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 overflow-hidden relative">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-4xl mb-8 group-hover:bg-blue-600 transition-all group-hover:scale-110">
                  {s.icon}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{s.title}</h3>
                <p className="text-slate-500 font-bold leading-relaxed mb-8">{s.description}</p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-blue-600 font-black text-sm hover:gap-4 transition-all">
                  احجز الآن
                  <svg className="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stunning Call to Action */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[4rem] p-12 lg:p-24 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]"></div>
          
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-8 relative z-10 leading-tight">ابدأ رحلة ابتسامتك الجديدة <br/> اليوم في تطوان</h2>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto relative z-10 font-bold">
            لا تتردد في الاتصال بنا للحصول على استشارة أولية مجانية. نحن هنا لخدمتكم.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
             <Link to="/contact" className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-blue-500 transition-all">احجز موعدك</Link>
             <a href={`tel:${PHONE}`} className="bg-white text-slate-900 px-12 py-5 rounded-2xl font-black text-xl hover:bg-slate-100 transition-all">اتصل بنا: {PHONE}</a>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-float { animation: float 5s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default Home;
