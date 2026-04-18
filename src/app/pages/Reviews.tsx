import { useState } from "react";
import { Star, ThumbsUp, CheckCircle } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "سارة أحمد",
    date: "مارس 2026",
    rating: 5,
    product: "شامبو زيت الأرغان المغذي",
    text: "منتج رائع جداً! شعري أصبح أكثر لمعاناً ونعومة بعد أسبوع واحد فقط. الرائحة جميلة وخفيفة وتدوم طويلاً. سعيدة جداً بهذا الشامبو وسأستمر في استخدامه.",
    image: "https://images.unsplash.com/photo-1612833833572-4f2709907bc4?w=60&q=80",
    verified: true,
    likes: 24,
    category: "haircare",
  },
  {
    id: 2,
    name: "فاطمة عمر",
    date: "فبراير 2026",
    rating: 5,
    product: "لوشن الجسم بالتوت والمسك",
    text: "هذا اللوشن رائع بشكل لا يصدق! الرائحة تدوم طوال اليوم والبشرة تصبح ناعمة جداً من أول استخدام. أنصح به لجميع الفتيات.",
    image: "https://images.unsplash.com/photo-1710196598595-7dcfd465bd77?w=60&q=80",
    verified: true,
    likes: 18,
    category: "bodycare",
  },
  {
    id: 3,
    name: "منى خالد",
    date: "يناير 2026",
    rating: 5,
    product: "ماسك الشعر بالكولاجين",
    text: "استخدمت هذا الماسك لأول مرة الأسبوع الماضي وشعري تغير تماماً! أصبح أكثر كثافة ونعومة وبريقاً. أحسن منتج جربته حتى الآن.",
    image: "https://images.unsplash.com/photo-1762522916979-5c80f3f5b0cd?w=60&q=80",
    verified: true,
    likes: 31,
    category: "haircare",
  },
  {
    id: 4,
    name: "نور الهدى",
    date: "أبريل 2026",
    rating: 4,
    product: "زيت الشعر بالحبة السوداء",
    text: "منتج ممتاز ونتيجته ملحوظة بعد استخدام منتظم. التغليف أنيق والجودة ممتازة. الشعر أصبح أكثف ملحوظاً بعد شهر من الاستخدام.",
    image: "https://images.unsplash.com/photo-1612833833572-4f2709907bc4?w=60&q=80",
    verified: true,
    likes: 15,
    category: "haircare",
  },
  {
    id: 5,
    name: "أميرة حسن",
    date: "مارس 2026",
    rating: 5,
    product: "سكراب الجسم بالسكر والورد",
    text: "أفضل سكراب جربته في حياتي! يُزيل الخلايا الميتة بشكل رائع والرائحة منعشة جداً. البشرة تصبح ناعمة كالحرير بعد الاستخدام.",
    image: "https://images.unsplash.com/photo-1710196598595-7dcfd465bd77?w=60&q=80",
    verified: true,
    likes: 42,
    category: "bodycare",
  },
  {
    id: 6,
    name: "رنا محمد",
    date: "فبراير 2026",
    rating: 5,
    product: "حافظة الشعر الحريرية الفاخرة",
    text: "غطاء الرأس الحريري أحدث فرقاً كبيراً في شعري! أصبح شعري أقل تجعداً في الصباح ويبدو أكثر صحة. هدية مثالية لكل فتاة.",
    image: "https://images.unsplash.com/photo-1762522916979-5c80f3f5b0cd?w=60&q=80",
    verified: true,
    likes: 28,
    category: "accessories",
  },
];

const stats = [
  { label: "5 نجوم", pct: 75, count: 312 },
  { label: "4 نجوم", pct: 18, count: 75 },
  { label: "3 نجوم", pct: 5, count: 21 },
  { label: "2 نجوم", pct: 1, count: 4 },
  { label: "نجمة واحدة", pct: 1, count: 4 },
];

const categories = ["الكل", "العناية بالشعر", "العناية بالجسم", "اكسسوارات"];
const catMap: Record<string, string> = {
  "الكل": "all",
  "العناية بالشعر": "haircare",
  "العناية بالجسم": "bodycare",
  "اكسسوارات": "accessories",
};

export function Reviews() {
  const [selectedCat, setSelectedCat] = useState("الكل");
  const [showForm, setShowForm] = useState(false);
  const [review, setReview] = useState({ name: "", product: "", rating: 5, text: "" });
  const [submitted, setSubmitted] = useState(false);
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());

  const filtered = selectedCat === "الكل"
    ? reviews
    : reviews.filter((r) => r.category === catMap[selectedCat]);

  const toggleLike = (id: number) => {
    setLikedIds((prev) => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });
  };

  return (
    <div dir="rtl" style={{ fontFamily: "Tajawal, sans-serif" }} className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#40635f] py-16 px-4 text-center">
        <div className="inline-block bg-[#f8bd8e]/20 border border-[#f8bd8e]/40 text-[#f8bd8e] px-4 py-1.5 rounded-full text-sm mb-4">
           آراء عملائنا
        </div>
        <h1 className="text-white mb-3" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
          مراجعات العملاء
        </h1>
        <p className="text-white/70">تجارب حقيقية من عملائنا المميزات</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* Rating Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Overall */}
          <div className="bg-[#40635f] rounded-3xl p-8 text-center text-white">
            <div style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "4rem", lineHeight: 1, color: "#f8bd8e" }}>
              4.9
            </div>
            <div className="flex justify-center gap-1 my-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-[#f8bd8e] text-[#f8bd8e]" />
              ))}
            </div>
            <p className="text-white/70 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
              من أصل 416 مراجعة
            </p>
          </div>

          {/* Breakdown */}
          <div className="md:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-[#f0ede8]">
            <h3 className="text-[#40635f] mb-5" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>
              توزيع التقييمات
            </h3>
            <div className="space-y-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <span className="text-sm text-gray-500 w-20 shrink-0" style={{ fontFamily: "Tajawal, sans-serif" }}>
                    {stat.label}
                  </span>
                  <div className="flex-1 h-2.5 bg-[#f0ede8] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#f8bd8e] rounded-full transition-all duration-1000"
                      style={{ width: `${stat.pct}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-400 w-8 shrink-0 text-left" style={{ fontFamily: "Cairo, sans-serif" }}>
                    {stat.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full text-sm border transition-all ${
                  selectedCat === cat
                    ? "bg-[#40635f] text-white border-[#40635f]"
                    : "border-[#e5e7eb] text-gray-600 hover:border-[#40635f]"
                }`}
                style={{ fontFamily: "Tajawal, sans-serif" }}
              >
                {cat}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[#f8bd8e] hover:bg-[#f0a96a] text-white px-5 py-2.5 rounded-full text-sm transition-all"
            style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
          >
            + أضيفي مراجعتكِ
          </button>
        </div>

        {/* Add Review Form */}
        {showForm && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#f0ede8] mb-8">
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                <h3 className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}>
                  شكراً لمراجعتكِ!
                </h3>
                <p className="text-gray-500 mt-2" style={{ fontFamily: "Tajawal, sans-serif" }}>
                  سيتم نشر مراجعتكِ بعد المراجعة.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-[#40635f] mb-5" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>
                  شاركي تجربتكِ
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="اسمكِ"
                    value={review.name}
                    onChange={(e) => setReview((r) => ({ ...r, name: e.target.value }))}
                    className="px-4 py-3 rounded-xl border border-[#e5e7eb] text-sm focus:outline-none focus:border-[#40635f]"
                    style={{ fontFamily: "Tajawal, sans-serif" }}
                  />
                  <input
                    type="text"
                    placeholder="اسم المنتج"
                    value={review.product}
                    onChange={(e) => setReview((r) => ({ ...r, product: e.target.value }))}
                    className="px-4 py-3 rounded-xl border border-[#e5e7eb] text-sm focus:outline-none focus:border-[#40635f]"
                    style={{ fontFamily: "Tajawal, sans-serif" }}
                  />
                </div>
                <div className="mb-4">
                  <p className="text-gray-600 text-sm mb-2" style={{ fontFamily: "Tajawal, sans-serif" }}>تقييمكِ:</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button key={s} onClick={() => setReview((r) => ({ ...r, rating: s }))}>
                        <Star
                          size={28}
                          className={s <= review.rating ? "fill-[#f8bd8e] text-[#f8bd8e]" : "text-gray-200"}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  placeholder="شاركي تجربتكِ مع المنتج..."
                  value={review.text}
                  onChange={(e) => setReview((r) => ({ ...r, text: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-[#e5e7eb] text-sm focus:outline-none focus:border-[#40635f] resize-none mb-4"
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                />
                <button
                  onClick={() => { if (review.name && review.text) setSubmitted(true); }}
                  className="bg-[#40635f] hover:bg-[#355754] text-white px-8 py-3 rounded-full transition-all"
                  style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
                >
                  نشر المراجعة
                </button>
              </>
            )}
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((review) => (
            <div key={review.id} className="bg-white rounded-3xl p-6 shadow-sm border border-[#f0ede8] hover:shadow-md transition-shadow">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-800" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600, fontSize: "0.9rem" }}>
                        {review.name}
                      </span>
                      {review.verified && (
                        <CheckCircle size={14} className="text-[#40635f]" />
                      )}
                    </div>
                    <span className="text-gray-400 text-xs" style={{ fontFamily: "Tajawal, sans-serif" }}>{review.date}</span>
                  </div>
                </div>
                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#f8bd8e] text-[#f8bd8e]" />
                  ))}
                </div>
              </div>

              {/* Product */}
              <div className="inline-block bg-[#40635f]/10 text-[#40635f] text-xs px-3 py-1 rounded-full mb-3" style={{ fontFamily: "Tajawal, sans-serif" }}>
                {review.product}
              </div>

              {/* Text */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4" style={{ fontFamily: "Tajawal, sans-serif" }}>
                "{review.text}"
              </p>

              {/* Like */}
              <button
                onClick={() => toggleLike(review.id)}
                className={`flex items-center gap-2 text-xs transition-colors ${
                  likedIds.has(review.id) ? "text-[#40635f]" : "text-gray-400 hover:text-[#40635f]"
                }`}
                style={{ fontFamily: "Tajawal, sans-serif" }}
              >
                <ThumbsUp size={14} className={likedIds.has(review.id) ? "fill-[#40635f]" : ""} />
                مفيد ({review.likes + (likedIds.has(review.id) ? 1 : 0)})
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="bg-[#fdf8f4] rounded-3xl p-10 border border-[#f0ede8]">
            <h3 className="text-[#40635f] mb-3" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.5rem" }}>
              هل جربتِ منتجاتنا؟
            </h3>
            <p className="text-gray-600 mb-6" style={{ fontFamily: "Tajawal, sans-serif" }}>
              شاركي تجربتكِ وساعدي العملاء الآخرين في اتخاذ قرارهم
            </p>
            <button
              onClick={() => { setShowForm(true); window.scrollTo({ top: 400, behavior: "smooth" }); }}
              className="bg-[#40635f] hover:bg-[#355754] text-white px-8 py-3.5 rounded-full transition-all"
              style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
            >
              أضيفي مراجعتكِ الآن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
