export function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800">سياسة الخصوصية</h2>
      </div>

      <div className="bg-white/40 backdrop-blur-sm rounded-lg p-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-lg p-4">
            <p className="text-sm text-orange-900">
              <strong>آخر تحديث:</strong> 19 يناير 2026
            </p>
            <p className="text-sm text-orange-800 mt-2">
              في Hotel Kawafel، نحن ملتزمون بحماية خصوصيتك وبياناتك الشخصية. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية معلوماتك.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. المعلومات التي نجمعها</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong className="text-gray-800">أ. معلومات الحساب:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 mr-4">
              <li>الاسم الكامل</li>
              <li>عنوان البريد الإلكتروني</li>
              <li>رقم الجوال</li>
              <li>كلمة المرور (مشفرة)</li>
            </ul>

            <p className="text-sm text-gray-600 leading-relaxed mt-3 mb-2">
              <strong className="text-gray-800">ب. معلومات الحجز:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 mr-4">
              <li>نوع الخدمة المحجوزة</li>
              <li>تاريخ ووقت الحجز</li>
              <li>عدد الأشخاص ومدة الخدمة</li>
              <li>العنوان والموقع</li>
              <li>معلومات الدفع</li>
            </ul>

            <p className="text-sm text-gray-600 leading-relaxed mt-3 mb-2">
              <strong className="text-gray-800">ج. معلومات الاستخدام:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 mr-4">
              <li>نشاطك داخل التطبيق</li>
              <li>تفضيلاتك واختياراتك</li>
              <li>سجل الحجوزات السابقة</li>
              <li>تقييماتك وملاحظاتك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. كيف نستخدم معلوماتك</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نستخدم معلوماتك للأغراض التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>معالجة وتنفيذ حجوزاتك الفندقية</li>
              <li>تحسين جودة خدماتنا وتجربة المستخدم</li>
              <li>التواصل معك بشأن حجوزاتك والتحديثات</li>
              <li>إرسال إشعارات وتذكيرات بمواعيد الحجز</li>
              <li>معالجة المدفوعات والفواتير</li>
              <li>تقديم دعم العملاء والرد على استفساراتك</li>
              <li>إرسال عروض وخصومات (بموافقتك)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. مشاركة المعلومات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نحن لا نبيع أو نؤجر معلوماتك الشخصية لأي طرف ثالث. قد نشارك معلوماتك فقط في الحالات التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>الموظفين والمقدمين:</strong> لتنفيذ خدماتك المحجوزة</li>
              <li><strong>مزودي الخدمات:</strong> الذين يساعدوننا في تشغيل التطبيق (مثل خدمات الاستضافة والدفع)</li>
              <li><strong>الامتثال القانوني:</strong> عند الطلب من السلطات المختصة</li>
              <li><strong>حماية الحقوق:</strong> لحماية حقوقنا وسلامة المستخدمين</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. حماية معلوماتك</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نستخدم تدابير أمنية متقدمة لحماية معلوماتك:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>تشفير SSL لحماية البيانات أثناء النقل</li>
              <li>تشفير كلمات المرور</li>
              <li>خوادم آمنة ومحمية</li>
              <li>تحديثات أمنية منتظمة</li>
              <li>وصول محدود للموظفين المخولين فقط</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. حقوقك</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لديك الحقوق التالية بشأن بياناتك الشخصية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>الوصول:</strong> يمكنك طلب نسخة من بياناتك الشخصية</li>
              <li><strong>التصحيح:</strong> يمكنك تحديث أو تصحيح بياناتك</li>
              <li><strong>الحذف:</strong> يمكنك طلب حذف حسابك وبياناتك</li>
              <li><strong>الاعتراض:</strong> يمكنك الاعتراض على معالجة بياناتك لأغراض معينة</li>
              <li><strong>النقل:</strong> يمكنك طلب نقل بياناتك إلى خدمة أخرى</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. الكوكيز وتتبع البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم الكوكيز وتقنيات التتبع لتحسين تجربتك في التطبيق. يمكنك التحكم في إعدادات الكوكيز من خلال متصفحك. بعض الكوكيز ضرورية لعمل التطبيق بشكل صحيح.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. الاحتفاظ بالبيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بمعلوماتك الشخصية طالما كان حسابك نشطاً أو حسب الحاجة لتقديم الخدمات. بعد حذف حسابك، قد نحتفظ ببعض البيانات للامتثال القانوني أو لحل النزاعات.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. خصوصية الأطفال</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              خدماتنا مخصصة للبالغين فقط (18 عاماً فأكثر). نحن لا نجمع معلومات شخصية من الأطفال دون سن 18 عاماً عن قصد. إذا علمت أن طفلك قدم معلومات شخصية، يرجى الاتصال بنا فوراً.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. التغييرات على سياسة الخصوصية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار داخل التطبيق. يُنصح بمراجعة هذه الصفحة بشكل دوري.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. الامتثال القانوني</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نلتزم بأنظمة حماية البيانات الشخصية في المملكة العربية السعودية. نحن نتعاون مع السلطات المختصة لضمان الامتثال الكامل للقوانين واللوائح.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">11. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              إذا كانت لديك أي أسئلة أو استفسارات حول سياسة الخصوصية، يرجى التواصل معنا:
            </p>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> privacy@hotelkawafel.shop</p>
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
