import { useState } from 'react';
import { Hotel, Bed, Users, Sparkles, Utensils, Calendar, Star, Phone, Mail, MapPin, ArrowRight, Download, ChevronRight, ExternalLink, BookOpen } from 'lucide-react';

interface LandingPageProps {
  onLoginClick: () => void;
  onBlogClick: () => void;
}

export function LandingPage({ onLoginClick, onBlogClick }: LandingPageProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.');
    setContactForm({ name: '', email: '', phone: '', message: '' });
  };

  const features = [
    {
      icon: Bed,
      title: 'غرف فندقية فاخرة',
      description: 'إقامة مريحة وفاخرة مع أفضل الخدمات والمرافق الحديثة'
    },
    {
      icon: Users,
      title: 'قاعات مؤتمرات',
      description: 'قاعات مجهزة بأحدث التقنيات لاجتماعاتك ومؤتمراتك المهنية'
    },
    {
      icon: Sparkles,
      title: 'سبا ورفاهية',
      description: 'خدمات استرخاء وعناية صحية من الدرجة الأولى'
    },
    {
      icon: Utensils,
      title: 'مطاعم وتقديم طعام',
      description: 'أشهى المأكولات العالمية والمحلية من طهاة محترفين'
    },
    {
      icon: Calendar,
      title: 'تنظيم فعاليات',
      description: 'تنظيم احترافي لجميع أنواع المناسبات والفعاليات الخاصة'
    }
  ];

  const testimonials = [
    {
      name: 'عبدالله السعيد',
      role: 'مدير تنفيذي',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تجربة رائعة! الخدمات ممتازة والموظفون محترفون جداً. حجزت قاعة مؤتمرات وكانت مجهزة بشكل مثالي.'
    },
    {
      name: 'سارة أحمد',
      role: 'منظمة فعاليات',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      text: 'أفضل فندق للفعاليات! ساعدوني في تنظيم حفل زفاف رائع وكل شيء كان مثالي. أنصح الجميع بهم!'
    },
    {
      name: 'محمد العتيبي',
      role: 'رجل أعمال',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'التطبيق سهل الاستخدام والحجز سريع. الغرف نظيفة جداً والخدمة على مدار الساعة. تجربة استثنائية!'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50" dir="rtl">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Hotel className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">Hotel Kawafel</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={onBlogClick}
                className="text-gray-600 hover:text-orange-600 transition-colors flex items-center gap-2"
              >
                <BookOpen className="w-5 h-5" />
                <span className="hidden sm:inline">المدونة</span>
              </button>
              <button
                onClick={onLoginClick}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl"
              >
                تسجيل الدخول
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium">
                تجربة فندقية فاخرة 🏨
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                احجز تجربتك الفندقية المثالية
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                استمتع بأفضل الخدمات الفندقية في المملكة العربية السعودية. من غرف فاخرة إلى قاعات مؤتمرات مجهزة وخدمات سبا راقية.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onLoginClick}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-xl hover:shadow-2xl flex items-center gap-2 text-lg font-medium"
                >
                  ابدأ الحجز الآن
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="#contact"
                  className="bg-white text-orange-600 px-8 py-4 rounded-xl hover:bg-orange-50 transition-all shadow-lg hover:shadow-xl border-2 border-orange-200 text-lg font-medium"
                >
                  تواصل معنا
                </a>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-orange-600">500+</div>
                  <div className="text-sm text-gray-600">حجز ناجح</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-600">4.9</div>
                  <div className="text-sm text-gray-600">تقييم العملاء</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-600">5</div>
                  <div className="text-sm text-gray-600">خدمات متنوعة</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl blur-3xl opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop"
                alt="Hotel Luxury"
                className="relative rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">خدماتنا المميزة</h2>
            <p className="text-xl text-gray-600">نوفر لك أفضل الخدمات الفندقية بجودة عالية</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-orange-100"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <Hotel className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">والمزيد قريباً...</h3>
              <p className="text-orange-100 leading-relaxed">نعمل باستمرار على إضافة خدمات جديدة لتلبية جميع احتياجاتك</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ماذا يقول عملاؤنا عن تجربتهم معنا</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">حمّل التطبيق الآن</h2>
              <p className="text-xl text-orange-100 leading-relaxed">
                احصل على تجربة أفضل من خلال تطبيق Hotel Kawafel على هاتفك. احجز بسهولة وسرعة في أي وقت ومن أي مكان.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-orange-600 px-8 py-4 rounded-xl hover:bg-orange-50 transition-all shadow-xl hover:shadow-2xl flex items-center gap-3 font-medium">
                  <Download className="w-6 h-6" />
                  قريباً على App Store
                </button>
                <button className="bg-white text-orange-600 px-8 py-4 rounded-xl hover:bg-orange-50 transition-all shadow-xl hover:shadow-2xl flex items-center gap-3 font-medium">
                  <Download className="w-6 h-6" />
                  قريباً على Google Play
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=800&fit=crop"
                alt="Mobile App"
                className="rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 px-4 bg-white/40 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-xl text-gray-600">نحن هنا للإجابة على جميع استفساراتك</p>
          </div>
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="أحمد محمد"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="example@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  رقم الجوال
                </label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="+966 5XX XXX XXX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الرسالة
                </label>
                <textarea
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-xl hover:shadow-2xl text-lg font-medium"
              >
                إرسال الرسالة
              </button>
            </form>
            <div className="grid md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">اتصل بنا</div>
                  <div className="text-sm text-gray-600">+966 555 789 456</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">راسلنا</div>
                  <div className="text-sm text-gray-600">support@hotelkawafel.shop</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">الموقع</div>
                  <div className="text-sm text-gray-600">الرياض، المملكة العربية السعودية</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Hotel className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">Hotel Kawafel</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                تجربة فندقية فاخرة تجمع بين الرفاهية والخدمة المتميزة
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">خدماتنا</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>غرف فندقية</li>
                <li>قاعات مؤتمرات</li>
                <li>سبا ورفاهية</li>
                <li>مطاعم وتقديم طعام</li>
                <li>تنظيم فعاليات</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button onClick={onLoginClick} className="hover:text-orange-400 transition-colors">
                    تسجيل الدخول
                  </button>
                </li>
                <li>
                  <button onClick={onBlogClick} className="hover:text-orange-400 transition-colors">
                    المدونة
                  </button>
                </li>
                <li>
                  <a href="#contact" className="hover:text-orange-400 transition-colors">
                    تواصل معنا
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">تطوير بواسطة</h4>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-orange-400 hover:text-orange-300 transition-colors group"
              >
                <span className="text-sm font-medium">Hoska Dev</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                شركة متخصصة في تطوير تطبيقات الويب والموبايل
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2026 Hotel Kawafel. جميع الحقوق محفوظة. تطوير بواسطة <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:text-orange-300">Hoska Dev</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
