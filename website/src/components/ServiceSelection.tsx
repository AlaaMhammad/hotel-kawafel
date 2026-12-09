import { ServiceType } from '../App';
import { Bed, Users2, Waves, UtensilsCrossed, PartyPopper, Check, Sparkles, ArrowLeft } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'suite-rooms' as ServiceType,
      name: 'غرف فندقية',
      description: 'غرف وأجنحة فاخرة بإطلالات رائعة',
      icon: Bed,
      price: 'من 300 ريال لليلة',
      color: 'from-orange-500 via-orange-600 to-orange-700',
      features: ['غرف مريحة', 'إطلالة مميزة', 'إنترنت مجاني', 'خدمة الغرف 24/7']
    },
    {
      id: 'conference-halls' as ServiceType,
      name: 'قاعات مؤتمرات',
      icon: Users2,
      description: 'قاعات مجهزة بأحدث التقنيات للمؤتمرات',
      price: 'من 800 ريال لليوم',
      color: 'from-yellow-500 via-yellow-600 to-orange-500',
      features: ['تقنيات حديثة', 'مساحات واسعة', 'دعم فني', 'ضيافة كاملة']
    },
    {
      id: 'spa-wellness' as ServiceType,
      name: 'سبا ورفاهية',
      icon: Waves,
      description: 'خدمات سبا واسترخاء وعلاجات صحية',
      price: 'من 250 ريال للجلسة',
      color: 'from-yellow-400 via-orange-400 to-orange-500',
      features: ['جلسات استرخاء', 'علاجات طبيعية', 'مساج احترافي', 'ساونا وجاكوزي']
    },
    {
      id: 'restaurant-catering' as ServiceType,
      name: 'مطاعم وتقديم طعام',
      icon: UtensilsCrossed,
      description: 'مطاعم فاخرة وخدمة تقديم طعام متميزة',
      price: 'من 200 ريال للفرد',
      color: 'from-orange-400 via-orange-500 to-orange-600',
      features: ['أطباق عالمية', 'طهاة محترفون', 'بوفيه مفتوح', 'خدمة VIP']
    },
    {
      id: 'event-planning' as ServiceType,
      name: 'تنظيم فعاليات',
      icon: PartyPopper,
      description: 'تنظيم شامل للفعاليات والمناسبات الخاصة',
      price: 'من 2000 ريال للفعالية',
      color: 'from-orange-600 via-orange-700 to-orange-800',
      features: ['تخطيط كامل', 'تنسيق احترافي', 'ديكور فاخر', 'فريق متخصص']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">اختر نوع الخدمة</h2>
        <p className="text-gray-600">اختر الخدمة المناسبة لاحتياجاتك</p>
      </div>

      <div className="space-y-4">
        {services.map(service => {
          const IconComponent = service.icon;
          return (
            <div
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="bg-white/40 backdrop-blur-sm rounded-lg overflow-hidden hover:bg-orange-50 transition-all cursor-pointer active:scale-98"
            >
              <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <IconComponent className="w-10 h-10" />
                    <div>
                      <h3 className="text-white mb-1">{service.name}</h3>
                      <p className="text-sm text-white/90">{service.description}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-white/90">{service.price}</p>
                  <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-colors text-white flex items-center gap-1">
                    احجز الآن
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <p className="text-sm text-gray-600 mb-3">المميزات:</p>
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-orange-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 bg-gradient-to-br from-orange-100 via-yellow-100 to-orange-100 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-orange-600" />
          <div>
            <p className="text-sm text-gray-700 mb-1">تجربة فندقية استثنائية</p>
            <p className="text-xs text-gray-600">
              خدمات فندقية متكاملة ومرافق عصرية لتجربة إقامة لا تُنسى
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}