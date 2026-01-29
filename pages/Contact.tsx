
import React, { useState } from 'react';
import { DR_NAME, PHONE, WHATSAPP_NUMBER, MAP_IFRAME, SERVICES, INSTAGRAM_DIRECT_URL } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `أهلاً دكتورة سكينة العلالي، أرغب في حجز موعد جديد:\n\n👤 الإسم الكامل: ${formData.fullName}\n📞 رقم الهاتف: ${formData.phone}\n📧 البريد الإلكتروني: ${formData.email}\n🦷 الخدمة المطلوبة: ${formData.service}\n📅 تاريخ الموعد: ${formData.date}\n⏰ التوقيت: ${formData.time}`;
    
    // الموعد يرسل مباشرة للواتساب كونه الطريقة الأكثر فعالية للحجز في المغرب
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-blue-50/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm bg-blue-100 px-4 py-1 rounded-full">احجز الآن</span>
          <h1 className="text-5xl font-black text-slate-900 mt-4 mb-4">صفحة حجز المواعيد</h1>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto text-lg">
            نسعد باستقبالكم في عيادتنا بتطوان. يرجى ملء الاستمارة أدناه للحصول على موعد مؤكد.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Form Container */}
          <div className="lg:col-span-7 bg-white p-8 lg:p-12 rounded-[2.5rem] shadow-2xl shadow-blue-900/10 border border-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 mr-2">الإسم الكامل (Nom Complet)</label>
                <input 
                  type="text" 
                  id="fullName" 
                  required 
                  value={formData.fullName} 
                  onChange={handleChange} 
                  className="w-full bg-slate-50 px-6 py-5 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 border border-slate-100 transition-all font-bold text-slate-800" 
                  placeholder="مثال: محمد العلمي" 
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 mr-2">رقم الهاتف (Téléphone)</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required 
                    value={formData.phone} 
                    onChange={handleChange} 
                    className="w-full bg-slate-50 px-6 py-5 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 border border-slate-100 transition-all font-bold text-slate-800" 
                    placeholder="06XXXXXXXX" 
                    dir="ltr" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 mr-2">البريد الإلكتروني (Email)</label>
                  <input 
                    type="email" 
                    id="email" 
                    required 
                    value={formData.email} 
                    onChange={handleChange} 
                    className="w-full bg-slate-50 px-6 py-5 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 border border-slate-100 transition-all font-bold text-slate-800" 
                    placeholder="example@mail.com" 
                    dir="ltr" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 mr-2">الخدمة المطلوبة (Service)</label>
                <select 
                  id="service" 
                  required 
                  value={formData.service} 
                  onChange={handleChange} 
                  className="w-full bg-slate-50 px-6 py-5 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 border border-slate-100 transition-all font-bold text-slate-800 appearance-none"
                >
                  <option value="">-- اختر الخدمة --</option>
                  {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                  <option value="استشارة طبية">استشارة طبية</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 mr-2">تاريخ الموعد (Date)</label>
                  <input 
                    type="date" 
                    id="date" 
                    required 
                    value={formData.date} 
                    onChange={handleChange} 
                    className="w-full bg-slate-50 px-6 py-5 rounded-2xl outline-none border border-slate-100 font-bold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 mr-2">ساعة الموعد (Heure)</label>
                  <input 
                    type="time" 
                    id="time" 
                    required 
                    value={formData.time} 
                    onChange={handleChange} 
                    className="w-full bg-slate-50 px-6 py-5 rounded-2xl outline-none border border-slate-100 font-bold" 
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white py-6 rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-4 active:scale-95"
              >
                <span>تأكيد الحجز عبر واتساب</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
              </button>
              
              <p className="text-center text-slate-400 text-sm font-bold">
                سيتم تحويلك مباشرة للتواصل مع الدكتورة لتأكيد الموعد.
              </p>
            </form>
          </div>

          {/* Contact Details Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
              <h3 className="text-2xl font-black mb-6">معلومات الاتصال</h3>
              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl">📍</div>
                  <div>
                    <p className="text-blue-100 text-xs font-bold uppercase">الموقع</p>
                    <p className="font-bold text-lg leading-snug">تطوان، المغرب - شارع الجيش الملكي، وسط المدينة</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl">📞</div>
                  <div>
                    <p className="text-blue-100 text-xs font-bold uppercase">الهاتف الثابت</p>
                    <p className="font-black text-2xl" dir="ltr">{PHONE}</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl">📱</div>
                  <div>
                    <p className="text-blue-100 text-xs font-bold uppercase">إنستغرام</p>
                    <a href={INSTAGRAM_DIRECT_URL} target="_blank" className="font-bold text-lg hover:underline">@dr_soukaina_elallali</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2.5rem] overflow-hidden h-[300px] shadow-xl border-8 border-white">
              <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: MAP_IFRAME }} />
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
               <h4 className="font-black text-slate-900 mb-4 flex items-center gap-2">
                 <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
                 أوقات العمل (Horaires)
               </h4>
               <ul className="space-y-3 font-bold text-slate-600">
                 <li className="flex justify-between border-b border-slate-50 pb-2"><span>الإثنين - الجمعة</span> <span>09:00 - 18:00</span></li>
                 <li className="flex justify-between"><span>السبت</span> <span>09:00 - 13:00</span></li>
               </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
