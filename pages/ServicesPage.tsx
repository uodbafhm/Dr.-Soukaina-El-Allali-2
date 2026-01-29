
import React from 'react';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h1 className="text-5xl font-black text-gray-900 mb-6">خدماتنا المتميزة</h1>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto font-medium">
            نقدم خبرة شاملة للعناية بصحة فمكم وأسنانكم يومياً باستخدام أحدث الوسائل الطبية.
          </p>
        </div>

        <div className="space-y-20">
          {SERVICES.map((service, index) => (
            <div 
              key={service.id} 
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} bg-white rounded-[3rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100`}
            >
              <div className="lg:w-1/2 relative group overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-96 lg:h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center text-right">
                <div className="flex items-center gap-6 mb-8">
                  <span className="text-6xl">{service.icon}</span>
                  <div className="h-px bg-teal-100 flex-grow"></div>
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">{service.title}</h2>
                <p className="text-2xl text-gray-600 mb-10 leading-relaxed font-medium">
                  {service.description}
                </p>
                <div className="flex justify-start">
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center px-10 py-4 bg-teal-600 text-white rounded-2xl font-bold text-lg hover:bg-teal-700 transition-all shadow-xl shadow-teal-100"
                  >
                    استفسر عن هذه الخدمة
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-28 bg-teal-600 rounded-[3rem] p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
          <h3 className="text-3xl font-black text-white mb-6 relative z-10">هل لديك سؤال محدد؟</h3>
          <p className="text-teal-100 text-xl mb-12 max-w-2xl mx-auto relative z-10">
            نحن هنا للإجابة على جميع تساؤلاتكم وتوجيهكم نحو أفضل علاج ممكن لحالتكم.
          </p>
          <a 
            href="tel:0539716652" 
            className="inline-flex items-center bg-white text-teal-900 px-12 py-5 rounded-2xl font-black text-xl hover:bg-teal-50 transition-all relative z-10"
          >
            <span className="ml-3">📞 اتصل بنا الآن:</span>
            <span dir="ltr">0539716652</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
