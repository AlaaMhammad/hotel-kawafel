import { ChevronRight, Calendar, User, Clock, ArrowRight } from 'lucide-react';

interface BlogProps {
  onBack: () => void;
  onArticleClick: (articleId: number) => void;
}

export function Blog({ onBack, onArticleClick }: BlogProps) {
  const articles = [
    {
      id: 1,
      title: 'كيف تطور تطبيق ويب احترافي باستخدام React و TypeScript',
      excerpt: 'دليل شامل لتطوير تطبيقات الويب الحديثة باستخدام أفضل التقنيات والممارسات المتبعة في شركة Hoska Dev',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
      date: '25 يناير 2026',
      author: 'فريق Hoska Dev',
      readTime: '10 دقائق'
    },
    {
      id: 2,
      title: 'أفضل ممارسات تصميم واجهات المستخدم للتطبيقات العربية',
      excerpt: 'نصائح وإرشادات من خبراء Hoska Dev لتصميم واجهات مستخدم جذابة ومناسبة للمستخدم العربي',
      image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&h=400&fit=crop',
      date: '22 يناير 2026',
      author: 'فريق Hoska Dev',
      readTime: '12 دقيقة'
    },
    {
      id: 3,
      title: 'من الفكرة إلى الإطلاق: رحلة تطوير تطبيق Hotel Kawafel',
      excerpt: 'تعرف على كيفية تحويل فكرة بسيطة إلى تطبيق ناجح بفضل خبرة فريق Hoska Dev في تطوير التطبيقات',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
      date: '20 يناير 2026',
      author: 'فريق Hoska Dev',
      readTime: '15 دقيقة'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-b-3xl shadow-xl mb-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onBack}
            className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
            العودة للرئيسية
          </button>
          <h1 className="text-4xl font-bold text-white mb-2">مدونة Hotel Kawafel</h1>
          <p className="text-orange-100 text-lg">مقالات تقنية وإرشادات برمجية من فريق Hoska Dev</p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden cursor-pointer group"
              onClick={() => onArticleClick(article.id)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-orange-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {article.readTime}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-medium text-gray-700">{article.author}</span>
                  </div>
                  <div className="flex items-center gap-2 text-orange-600 group-hover:gap-3 transition-all">
                    <span className="text-sm font-medium">اقرأ المزيد</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
