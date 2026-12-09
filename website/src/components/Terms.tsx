interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white/40 backdrop-blur-sm rounded-lg p-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-lg p-4">
            <p className="text-sm text-orange-900">
              <strong>آخر تحديث:</strong> 19 يناير 2026
            </p>
            <p className="text-sm text-orange-800 mt-2">
              مرحباً بك في Hotel Kawafel. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بالشروط والأحكام التالية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدام تطبيق Hotel Kawafel، فإنك توافق على هذه الشروط وسياسة الخصوصية. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. الخدمات المقدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              Hotel Kawafel هو تطبيق لحجز الخدمات الفندقية في المملكة العربية السعودية. نوفر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>غرف فندقية فاخرة ومريحة لإقامة مميزة</li>
              <li>قاعات مؤتمرات مجهزة بأحدث التقنيات للفعاليات المهنية</li>
              <li>خدمات سبا ورفاهية للاسترخاء والعناية بالصحة</li>
              <li>مطاعم وتقديم طعام راقٍ للولائم والحفلات</li>
              <li>تنظيم فعاليات ومناسبات خاصة حسب احتياجاتك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. التسجيل والحساب</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب أن يكون عمرك 18 عاماً أو أكثر للتسجيل</li>
              <li>يجب تقديم معلومات صحيحة ودقيقة عند التسجيل</li>
              <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور الخاصة بك</li>
              <li>أنت مسؤول عن جميع الأنشطة التي تحدث ضمن حسابك</li>
              <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به لحسابك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. الحجز والدفع</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. إتمام الحجز:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>يجب ملء جميع تفاصيل الحجز المطلوبة بدقة</li>
                <li>يجب تحديد عدد الأشخاص ومدة الخدمة والتاريخ والعنوان</li>
                <li>الحجز يعتبر مؤكداً بعد استلام إشعار التأكيد</li>
                <li>نحتفظ بالحق في رفض أو إلغاء أي حجز</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. الأسعار:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>جميع الأسعار مُعلنة بالريال السعودي</li>
                <li>الأسعار قابلة للتغيير دون إشعار مسبق</li>
                <li>السعر المؤكد هو السعر وقت الحجز</li>
                <li>الأسعار تختلف حسب نوع الخدمة والمدة وعدد الأشخاص</li>
                <li>جميع الأسعار شاملة لضريبة القيمة المضافة 15%</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. طرق الدفع:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>حالياً نقبل الدفع النقدي فقط عند بدء الخدمة</li>
                <li>قريباً سنضيف طرق دفع إلكترونية آمنة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. الإلغاء والاسترداد</h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-yellow-900">
                <strong>سياسة الإلغاء:</strong>
              </p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>قبل 48 ساعة:</strong> إلغاء مجاني بدون أي رسوم</li>
              <li><strong>24-48 ساعة:</strong> رسوم إلغاء 30% من قيمة الحجز</li>
              <li><strong>أقل من 24 ساعة:</strong> رسوم إلغاء 60% من قيمة الحجز</li>
              <li><strong>عدم الحضور:</strong> لا يحق لك استرداد المبلغ</li>
              <li>في حالة الإلغاء من طرفنا (ظروف طارئة، إلخ)، يتم استرداد كامل المبلغ</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. السلوك والمسؤولية</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong className="text-gray-800">يجب عليك:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>احترام موظفي الفندق والنزلاء الآخرين</li>
              <li>الحفاظ على ممتلكات الفندق ومرافقه</li>
              <li>الالتزام بمواعيد تسجيل الدخول والخروج المحددة</li>
              <li>إبلاغنا بأي متطلبات خاصة أو احتياجات صحية</li>
              <li>عدم إزعاج النزلاء الآخرين أو القيام بأنشطة غير قانونية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. مسؤولية الفندق</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>جميع المرافق والغرف تخضع لمعايير الجودة والنظافة العالية</li>
              <li>الموظفون مدربون على تقديم خدمة احترافية ومميزة</li>
              <li>نلتزم بتوفير بيئة آمنة ومريحة لجميع النزلاء</li>
              <li>الفندق مؤمّن ضد الحوادث والأضرار غير المتعمدة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. إخلاء المسؤولية</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>أنت مسؤول عن ممتلكاتك الشخصية أثناء الإقامة</li>
              <li>نوصي باستخدام الخزائن الآمنة المتوفرة في الغرف</li>
              <li>لسنا مسؤولين عن فقدان أو تلف الممتلكات الشخصية</li>
              <li>قد يتم تعديل المرافق المتاحة حسب الظروف الطارئة</li>
              <li>نحن لا نضمن توفر جميع الخدمات في جميع الأوقات</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. الاحتياجات الخاصة والمتطلبات</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب إبلاغنا بأي احتياجات خاصة أو إعاقات قبل الحجز</li>
              <li>يجب ذكر أي متطلبات صحية أو دوائية مهمة</li>
              <li>نحتفظ بالحق في رفض الحجز إذا لم نتمكن من تلبية المتطلبات</li>
              <li>الفريق سيبذل قصارى جهده لتلبية احتياجاتك الخاصة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات في التطبيق (نصوص، صور، تصاميم، شعارات) محمية بحقوق الملكية الفكرية. لا يحق لك نسخها أو توزيعها دون إذن كتابي منا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">11. التصوير والنشر</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>قد نلتقط صوراً للمرافق والفعاليات لأغراض تسويقية</li>
              <li>بموافقتك، يمكننا نشر صور للفعاليات في مواد ترويجية</li>
              <li>يمكنك طلب عدم نشر أي صور بإبلاغنا مسبقاً</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">12. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. التعديلات تصبح سارية فور نشرها. استمرارك في استخدام التطبيق يعني قبولك للشروط المعدلة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">13. القانون الساري</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط لأنظمة وقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام التطبيق يحل وفقاً للقوانين السعودية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">14. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لأي أسئلة أو استفسارات حول شروط الاستخدام، يرجى التواصل معنا:
            </p>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> support@hotelkawafel.shop</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 789 456</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> hotelkawafel.shop</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              Hotel Kawafel - جميع الحقوق محفوظة © 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}