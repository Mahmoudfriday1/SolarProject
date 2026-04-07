import React from 'react';
import { Sun, BatteryCharging, Usb, Smartphone, Settings, ShieldCheck, MapPin, Zap, TrendingUp, Info, ArrowRight, Battery, Image as ImageIcon } from 'lucide-react';

const SolarProject = () => {
  const components = [
    { name: 'اللوح الشمسي', icon: <Sun className="w-8 h-8" />, desc: 'إنتاج الطاقة الكهربائية من الشمس', price: 'متوسط السعر' },
    { name: 'منظم الشحن', icon: <Settings className="w-8 h-8" />, desc: 'حماية النظام وتنظيم الجهد', price: 'بسيط' },
    { name: 'البطارية', icon: <Battery className="w-8 h-8" />, desc: 'تخزين الطاقة للاستخدام اللاحق', price: 'حسب السعة' },
    { name: 'USB', icon: <Usb className="w-8 h-8" />, desc: 'نقل الطاقة من النظام للهاتف', price: 'بسيط' },
    { name: 'الهاتف', icon: <Smartphone className="w-8 h-8" />, desc: 'الجهاز المستهدف للشحن', price: '-' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans shadow-sm" dir="rtl">
      {/* Header & Hero Section */}
      <header className="bg-slate-900 text-white pt-16 pb-8 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">مشروع شحن الهاتف بالطاقة الشمسية</h1>
        <p className="text-slate-400 text-lg mb-8">إعداد: Bassam Elabasery Mohamed</p>
        
        {/* Hero Image Section */}
        <div className="max-w-4xl mx-auto mb-10 overflow-hidden rounded-2xl border-4 border-slate-800 shadow-2xl bg-slate-800">
          <div className="relative group">
            <img 
              src="./public/Gemini_Generated_Image_83ij5v83ij5v83ij.png" 
              alt="Solar Charging Project" 
              className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 to-transparent p-6 text-right">
              <span className="bg-yellow-500 text-slate-900 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2 w-fit">
                <ImageIcon className="w-4 h-4" /> نموذج توضيحي للمشروع
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto text-slate-300 px-4">
          <p className="leading-relaxed">مع تطور التكنولوجيا، زاد الاعتماد على الهواتف. لذلك نحتاج إلى مصدر طاقة نظيف ومستمر مثل الطاقة الشمسية.</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto py-12 px-6">
        {/* هدف المشروع */}
        <section className="mb-20 text-center">
          <h2 className="text-2xl font-bold mb-6 border-b-2 border-yellow-500 inline-block pb-2 text-slate-800">هدف المشروع</h2>
          <p className="text-xl text-slate-600 leading-relaxed">توفير طريقة بسيطة لشحن الهاتف باستخدام الطاقة الشمسية بدون كهرباء تقليدية.</p>
        </section>

        {/* طريقة التوصيل */}
        <section className="mb-20 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold mb-12 text-center text-slate-800 underline decoration-yellow-500 decoration-4 underline-offset-8">طريقة التوصيل (شرح عملي)</h2>
          
          <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:gap-4 text-center">
            <div className="flex flex-col items-center gap-3 p-5 bg-slate-50 rounded-2xl border border-slate-100 w-44 hover:bg-yellow-50 transition-colors">
              <Sun className="w-16 h-16 text-yellow-500" strokeWidth={1.5}/>
              <span className="font-bold text-slate-800">لوح شمسي</span>
            </div>

            <ArrowRight className="w-8 h-8 text-slate-300 rotate-90 md:rotate-0" />

            <div className="flex flex-col items-center gap-3 p-5 bg-slate-50 rounded-2xl border border-slate-100 w-44 hover:bg-blue-50 transition-colors">
              <Settings className="w-16 h-16 text-slate-500" strokeWidth={1.5}/>
              <span className="font-bold text-slate-800">منظم شحن</span>
            </div>

            <ArrowRight className="w-8 h-8 text-slate-300 rotate-90 md:rotate-0" />

            <div className="flex flex-col items-center gap-3 p-5 bg-slate-50 rounded-2xl border border-slate-100 w-44 hover:bg-green-50 transition-colors">
              <Battery className="w-16 h-16 text-green-600" strokeWidth={1.5}/>
              <span className="font-bold text-slate-800">بطارية</span>
            </div>

            <ArrowRight className="w-8 h-8 text-slate-300 rotate-90 md:rotate-0" />

            <div className="relative flex flex-col items-center gap-4 p-8 bg-blue-600 rounded-3xl border-4 border-white shadow-xl w-52 transform hover:scale-105 transition-transform">
              <Smartphone className="w-20 h-20 text-white" strokeWidth={1}/>
              <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 flex items-center gap-1 bg-white px-2 py-1 rounded-full shadow-lg">
                <BatteryCharging className="w-5 h-5 text-green-500 animate-pulse" />
                <span className="text-[10px] font-black text-slate-900 uppercase">Charging</span>
              </div>
              <span className="font-bold text-white uppercase tracking-widest text-sm">الهاتف</span>
            </div>
          </div>
          <p className="text-center mt-10 text-slate-400 font-mono text-sm tracking-tighter">لوح شمسي ← منظم شحن → بطارية → USB → الهاتف</p>
        </section>

        {/* المكونات */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-10 text-slate-800 flex items-center gap-3">
            <span className="w-8 h-1 bg-yellow-500 rounded"></span> مكونات المشروع بالتفصيل
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {components.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:border-yellow-200 transition-all">
                <div className="text-yellow-600 mb-4 bg-yellow-50 w-fit p-3 rounded-xl">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-slate-800">{item.name}</h3>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">{item.desc}</p>
                <div className="text-[10px] font-bold text-slate-400 border-t pt-3">تكلفة: {item.price}</div>
              </div>
            ))}
          </div>
        </section>

        {/* المميزات والعيوب */}
        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 relative overflow-hidden">
            <h2 className="text-xl font-bold mb-6 text-emerald-900 flex items-center gap-2 relative z-10">
              <ShieldCheck className="w-6 h-6" /> مميزات المشروع
            </h2>
            <ul className="space-y-4 relative z-10">
              {['صديق للبيئة', 'يوفر كهرباء', 'مفيد في السفر', 'سهل التنفيذ'].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-emerald-800 font-medium leading-relaxed italic">✓ {text}</li>
              ))}
            </ul>
          </div>

          <div className="bg-rose-50 p-8 rounded-3xl border border-rose-100">
            <h2 className="text-xl font-bold mb-6 text-rose-900 flex items-center gap-2">
              <Info className="w-6 h-6" /> عيوب المشروع
            </h2>
            <ul className="space-y-4">
              {['يعتمد على الشمس', 'تكلفة مبدئية', 'أداء أقل في الليل'].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-rose-800 font-medium italic">! {text}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* الاستخدام والتطوير */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2 bg-slate-900 text-white p-10 rounded-3xl">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-yellow-500" /> تطوير الفكرة
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {['إضافة باور بانك', 'تصغير الحجم', 'زيادة الكفاءة'].map((text, i) => (
                <div key={i} className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center font-bold text-sm">{text}</div>
              ))}
            </div>
          </div>
          <div className="bg-yellow-500 p-10 rounded-3xl text-slate-900 flex flex-col justify-center">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><MapPin className="w-6 h-6" /> أماكن الاستخدام</h2>
            <p className="font-bold">الرحلات، المناطق النائية، وأثناء انقطاع الكهرباء.</p>
          </div>
        </div>

        {/* الخاتمة */}
        <footer className="text-center py-16 border-t border-slate-200">
          <p className="text-2xl text-slate-800 font-serif italic max-w-3xl mx-auto leading-loose">
            "الطاقة الشمسية هي المستقبل، وهذا المشروع خطوة بسيطة لاستخدامها."
          </p>
        </footer>
      </main>
    </div>
  );
};

export default SolarProject;