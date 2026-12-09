import { ChevronRight, Calendar, User, Clock, ExternalLink, Share2 } from 'lucide-react';

interface BlogArticle2Props {
  onBack: () => void;
}

export function BlogArticle2({ onBack }: BlogArticle2Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-b-3xl shadow-xl mb-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
            العودة للمدونة
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            أفضل ممارسات تصميم واجهات المستخدم للتطبيقات العربية
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-orange-100">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              22 يناير 2026
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              فريق Hoska Dev
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              12 دقيقة قراءة
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 pb-20">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          {/* Featured Image */}
          <div className="mb-8 rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=1200&h=600&fit=crop"
              alt="UI/UX Design for Arabic Apps"
              className="w-full h-auto"
            />
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed space-y-6">
            <p className="text-xl text-gray-600 font-medium">
              تصميم واجهات المستخدم للتطبيقات العربية له تحدياته الخاصة التي تتطلب فهماً عميقاً للثقافة والسياق العربي. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نمتلك خبرة واسعة في تصميم وتطوير واجهات مستخدم عربية جميلة وعملية تلبي توقعات المستخدمين في المنطقة.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">التحديات الخاصة بالتطبيقات العربية</h2>
            <p>
              تطوير واجهات المستخدم العربية يتطلب أكثر من مجرد ترجمة النصوص. هناك اعتبارات تقنية وتصميمية عديدة يجب مراعاتها. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نتعامل مع هذه التحديات بشكل يومي في مشاريعنا:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li><strong>الاتجاه من اليمين لليسار (RTL)</strong>: يؤثر على تخطيط جميع العناصر</li>
              <li><strong>الخطوط العربية</strong>: تتطلب معاملة خاصة لضمان القراءة الواضحة</li>
              <li><strong>طول النصوص</strong>: النصوص العربية غالباً أطول من الإنجليزية</li>
              <li><strong>السياق الثقافي</strong>: الألوان والصور لها معاني مختلفة</li>
              <li><strong>الأرقام</strong>: التعامل مع الأرقام العربية والهندية</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">اختيار الخطوط العربية المناسبة</h2>
            <p>
              الخط هو أحد أهم عناصر التصميم العربي. اختيار الخط المناسب يمكن أن يحدث فرقاً كبيراً في مظهر التطبيق وسهولة قراءته. في Hoska Dev، نفضل استخدام خطوط حديثة وواضحة مثل:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li><strong>Cairo</strong>: خط عصري ومتعدد الأوزان، ممتاز للتطبيقات الحديثة</li>
              <li><strong>Tajawal</strong>: خط أنيق يجمع بين الأصالة والحداثة</li>
              <li><strong>Almarai</strong>: خط بسيط وواضح، مثالي للقراءة الطويلة</li>
              <li><strong>IBM Plex Arabic</strong>: خط احترافي من IBM مناسب للتطبيقات المؤسسية</li>
            </ul>
            <p>
              المفتاح هو اختيار خط يدعم جميع الأحرف العربية بشكل صحيح ويحافظ على وضوح القراءة في جميع الأحجام. نحن في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a> نختبر الخطوط على أجهزة مختلفة قبل اختيار الخط النهائي للمشروع.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">تطبيق RTL بشكل صحيح</h2>
            <p>
              تطبيق الاتجاه من اليمين لليسار (RTL) ليس مجرد عكس التخطيط. هناك قواعد محددة يجب اتباعها لضمان تجربة مستخدم ممتازة. في Hoska Dev، نستخدم عدة تقنيات لتطبيق RTL بشكل احترافي:
            </p>
            <div className="bg-gray-900 text-green-400 p-6 rounded-xl my-6 font-mono text-sm overflow-x-auto">
              <code>
                {`<html dir="rtl" lang="ar">
  <body className="font-arabic">
    {/* محتوى التطبيق */}
  </body>
</html>`}
              </code>
            </div>
            <p>
              في CSS، نستخدم logical properties بدلاً من الخصائص الاتجاهية التقليدية. بدلاً من margin-left و margin-right، نستخدم margin-inline-start و margin-inline-end. هذا يجعل الكود يعمل تلقائياً في كلا الاتجاهين.
            </p>
            <p>
              مع Tailwind CSS، الذي نستخدمه كثيراً في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، يمكننا استخدام الـ RTL modifiers مثل rtl:text-right و ltr:text-left للتحكم الدقيق في التخطيط.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">التعامل مع النصوص المختلطة</h2>
            <p>
              كثيراً ما نواجه في التطبيقات العربية محتوى مختلط يجمع بين العربية والإنجليزية أو أرقام. هذا يتطلب معاملة خاصة لضمان ظهور المحتوى بشكل صحيح. في Hoska Dev، نستخدم عدة استراتيجيات:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li>استخدام unicode-bidi و direction بشكل صحيح</li>
              <li>تطبيق bidi-override عند الضرورة للنصوص المختلطة</li>
              <li>اختبار دقيق على مختلف المتصفحات والأجهزة</li>
              <li>استخدام خطوط تدعم Unicode بشكل كامل</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">الألوان والسياق الثقافي</h2>
            <p>
              الألوان لها معاني ودلالات مختلفة في الثقافات المختلفة. في الثقافة العربية والإسلامية، بعض الألوان لها أهمية خاصة. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نراعي هذه الاعتبارات عند اختيار لوحة الألوان:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li><strong>الأخضر</strong>: يرتبط بالإسلام ويعتبر لوناً إيجابياً</li>
              <li><strong>الأزرق</strong>: يوحي بالثقة والاحترافية</li>
              <li><strong>الذهبي</strong>: يرمز للفخامة والجودة</li>
              <li><strong>البرتقالي</strong>: يعطي إحساساً بالدفء والترحيب</li>
            </ul>
            <p>
              نتجنب أيضاً استخدام تركيبات ألوان قد تكون غير مناسبة ثقافياً أو صعبة القراءة مع الخطوط العربية. الهدف دائماً هو خلق تصميم جميل ومريح للعين.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">المساحات البيضاء والتباعد</h2>
            <p>
              المساحات البيضاء (White Space) مهمة جداً في التصميم العربي. الخطوط العربية تحتاج مساحة أكبر قليلاً للتنفس مقارنة بالخطوط اللاتينية. في Hoska Dev، نطبق قواعد محددة للتباعد:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li>زيادة line-height للنصوص العربية (عادة 1.8-2.0)</li>
              <li>توفير مساحة كافية بين الفقرات</li>
              <li>عدم ازدحام العناصر في الواجهة</li>
              <li>استخدام padding مناسب للأزرار والعناصر التفاعلية</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">الأيقونات والرموز</h2>
            <p>
              الأيقونات جزء مهم من أي واجهة مستخدم حديثة. لكن في التطبيقات العربية، يجب أن تكون الأيقونات واضحة ومفهومة في السياق العربي. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نتبع هذه الممارسات:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li>استخدام مكتبات أيقونات معروفة مثل Lucide React أو Font Awesome</li>
              <li>عكس الأيقونات الاتجاهية (مثل الأسهم) في وضع RTL</li>
              <li>إضافة تسميات نصية للأيقونات المهمة</li>
              <li>اختبار وضوح الأيقونات مع المستخدمين المستهدفين</li>
              <li>تجنب الأيقونات التي قد تكون غير مناسبة ثقافياً</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">النماذج والإدخالات</h2>
            <p>
              النماذج (Forms) هي نقطة التفاعل الرئيسية في معظم التطبيقات. تصميم نماذج عربية جيدة يتطلب اهتماماً بالتفاصيل. في Hoska Dev، نطبق هذه المبادئ:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li><strong>التسميات</strong>: نضعها فوق حقول الإدخال أو على اليمين</li>
              <li><strong>Placeholders</strong>: نستخدم نصوص إرشادية واضحة بالعربية</li>
              <li><strong>رسائل الخطأ</strong>: واضحة ومحددة ومكتوبة بلغة مفهومة</li>
              <li><strong>التحقق</strong>: تحقق فوري من البيانات مع رسائل واضحة</li>
              <li><strong>الأرقام</strong>: دعم كل من الأرقام العربية والإنجليزية</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">التصميم المتجاوب (Responsive)</h2>
            <p>
              التصميم المتجاوب أساسي في عصر الأجهزة المحمولة. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نصمم جميع تطبيقاتنا لتعمل بشكل مثالي على جميع الأجهزة:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li>نبدأ بتصميم الموبايل أولاً (Mobile First)</li>
              <li>نستخدم breakpoints مناسبة للشاشات المختلفة</li>
              <li>نختبر التخطيط على أجهزة حقيقية</li>
              <li>نتأكد من أن الخطوط مقروءة على الشاشات الصغيرة</li>
              <li>نحافظ على سهولة الاستخدام على اللمس</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">الأداء وتحميل الخطوط</h2>
            <p>
              الخطوط العربية قد تكون أكبر حجماً من الخطوط الإنجليزية لأنها تحتوي على حروف أكثر وأشكال مختلفة. في Hoska Dev، نحرص على تحسين أداء تحميل الخطوط:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li>استخدام font-display: swap لتجنب FOIT</li>
              <li>تحميل فقط الأوزان المستخدمة من الخط</li>
              <li>استخدام Google Fonts أو خطوط محلية محسّنة</li>
              <li>Preload للخطوط المهمة</li>
              <li>استخدام Variable Fonts عند الممكن</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">إمكانية الوصول (Accessibility)</h2>
            <p>
              إمكانية الوصول مهمة لجميع المستخدمين، بما في ذلك ذوي الإعاقة. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نلتزم بمعايير WCAG في جميع تطبيقاتنا العربية:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li>تباين ألوان كافٍ للنصوص</li>
              <li>دعم navigation بواسطة لوحة المفاتيح</li>
              <li>إضافة aria-labels بالعربية</li>
              <li>دعم screen readers العربية</li>
              <li>تكبير النصوص دون كسر التخطيط</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">الاختبار مع المستخدمين</h2>
            <p>
              لا يوجد بديل عن الاختبار الفعلي مع المستخدمين المستهدفين. في Hoska Dev، نجري دائماً اختبارات مع مستخدمين عرب حقيقيين للتأكد من أن التصميم:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li>سهل الفهم والاستخدام</li>
              <li>مناسب ثقافياً</li>
              <li>يحل المشكلات الحقيقية للمستخدمين</li>
              <li>يعمل بشكل جيد على الأجهزة المستخدمة فعلياً</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">أدوات ومكتبات مفيدة</h2>
            <p>
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نستخدم عدة أدوات ومكتبات تساعدنا في تطوير واجهات عربية ممتازة:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mr-6">
              <li><strong>react-i18next</strong>: لإدارة الترجمات والتدويل</li>
              <li><strong>date-fns</strong>: للتعامل مع التواريخ العربية</li>
              <li><strong>Tailwind CSS RTL</strong>: لدعم RTL في Tailwind</li>
              <li><strong>Radix UI</strong>: مكونات UI accessible تدعم RTL</li>
              <li><strong>Figma</strong>: للتصميم والنماذج الأولية</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">الخلاصة</h2>
            <p>
              تصميم واجهات مستخدم عربية ممتازة يتطلب فهماً عميقاً للتحديات التقنية والثقافية، بالإضافة إلى خبرة في تطبيق أفضل الممارسات. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نجمع بين هذه الخبرة والإبداع لنقدم واجهات مستخدم عربية جميلة، عملية، ومناسبة ثقافياً.
            </p>
            <p>
              سواء كنت تبحث عن تصميم تطبيق جديد أو تحسين واجهة موجودة، فريقنا المتخصص في Hoska Dev جاهز لمساعدتك. نحن نفهم السوق العربي ونعرف كيف نصنع تجارب مستخدم استثنائية للجمهور العربي.
            </p>

            <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-8 mt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">هل تحتاج تصميم واجهة عربية احترافية؟</h3>
              <p className="text-gray-700 mb-6">
                فريق التصميم والتطوير في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a> متخصص في إنشاء واجهات مستخدم عربية جميلة وعملية. تواصل معنا اليوم لمناقشة مشروعك.
              </p>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl font-medium"
              >
                تواصل مع Hoska Dev
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                هل أعجبك المقال؟ شاركه مع أصدقائك!
              </div>
              <button className="flex items-center gap-2 text-orange-600 hover:text-orange-700 transition-colors">
                <Share2 className="w-5 h-5" />
                <span className="font-medium">مشاركة</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
