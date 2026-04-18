import { Link } from "react-router";
import { Scissors, Sparkles, Leaf, Hand, Clock, ArrowLeft, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "تصفيف وتسريح الشعر",
    description: "نقدم أفضل تقنيات تصفيف الشعر على يد خبراء متخصصين، من التسريحات اليومية إلى تسريحات الأفراح والمناسبات.",
    price: "120 ج.م",
    duration: "60 دقيقة",
    features: ["تصفيف يومي", "تسريحات المناسبات", "تمليس الشعر", "تجعيد الشعر"],
    color: "#40635f",
    image: "https://images.unsplash.com/photo-1607835017779-c176b83b2dd8?w=400&q=80",
  },
  {
    icon: Sparkles,
    title: "علاجات الشعر المتقدمة",
    description: "علاجات متخصصة بأحدث التقنيات لترميم الشعر التالف وإعادة الحيوية والبريق لشعركِ.",
    price: "200 ج.م",
    duration: "90 دقيقة",
    features: ["علاج الكيراتين", "علاج البروتين", "علاج الكولاجين", "ماسكات مكثفة"],
    color: "#f8bd8e",
    image: "https://images.unsplash.com/photo-1754211568488-f8481375d6fb?w=400&q=80",
  },
  {
    icon: Leaf,
    title: "علاجات الجسم الطبيعية",
    description: "استرخي واستمتعي بجلسات العناية الجسدية المستوحاة من الوصفات التقليدية السودانية.",
    price: "180 ج.م",
    duration: "75 دقيقة",
    features: ["تقشير الجسم", "لفافات العناية", "ترطيب عميق", "مساج بالزيوت"],
    color: "#40635f",
    image: "https://images.unsplash.com/photo-1760647422523-f532034a49ce?w=400&q=80",
  },
  {
    icon: Hand,
    title: "العناية بالأظافر",
    description: "احصلي على أناملكِ الجميلة مع خدماتنا المتكاملة للعناية بالأظافر واليدين والقدمين.",
    price: "90 ج.م",
    duration: "45 دقيقة",
    features: ["مانيكير كلاسيك", "باديكير فاخر", "تركيب أظافر", "رسم أظافر"],
    color: "#f8bd8e",
    image: "https://images.unsplash.com/photo-1679307658813-da95b901ecd9?w=400&q=80",
  },
  {
    icon: Sparkles,
    title: "جلسات البشرة والعناية بالوجه",
    description: "فيشل فاخر بمنتجاتنا الطبيعية يمنح بشرتكِ إشراقة ونضارة غير مسبوقة.",
    price: "150 ج.م",
    duration: "60 دقيقة",
    features: ["تنظيف عميق", "ترطيب مكثف", "ماسكات بالطين", "تدليك الوجه"],
    color: "#40635f",
    image: "https://images.unsplash.com/photo-1772191530787-b9546da02fbc?w=400&q=80",
  },
  {
    icon: Leaf,
    title: "الحمام المغربي",
    description: "تجربة الحمام المغربي الأصيل بالصابون البلدي والكيس الخشن لجسم متجدد ومنتعش.",
    price: "250 ج.م",
    duration: "120 دقيقة",
    features: ["حمام بالبخار", "تقشير بالكيس", "صابون بلدي أصيل", "ترطيب بالغاسول"],
    color: "#f8bd8e",
    image: "https://images.unsplash.com/photo-1607835017779-c176b83b2dd8?w=400&q=80",
  },
];

export function Services() {
  return (
    <div dir="rtl" style={{ fontFamily: "Tajawal, sans-serif" }} className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative bg-[#40635f] py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-60 h-60 rounded-full bg-[#f8bd8e]" />
          <div className="absolute bottom-0 left-20 w-40 h-40 rounded-full bg-white" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
         
          <h1 className="text-white mb-4" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            خدماتنا الفاخرة
          </h1>
          <p className="text-white/70 max-w-xl mx-auto leading-relaxed">
            نقدم مجموعة شاملة من خدمات الجمال والعناية بأيدي خبيرات متخصصات، لأن كل امرأة تستحق لحظة من الرفاهية.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-[#f0ede8] hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                      style={{ backgroundColor: service.color }}
                    >
                      <Icon size={22} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 left-4">
                    <h3 className="text-white" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.1rem" }}>
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 text-sm leading-relaxed mb-4" style={{ fontFamily: "Tajawal, sans-serif" }}>
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-5">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle size={14} className="text-[#40635f] shrink-0" />
                        <span style={{ fontFamily: "Tajawal, sans-serif" }}>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Price & Duration */}
                  <div className="flex items-center justify-between py-4 border-t border-[#f0ede8]">
                    <div>
                      <div className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}>
                        {service.price}
                      </div>
                      <div className="flex items-center gap-1 text-gray-400 text-xs mt-0.5">
                        <Clock size={12} />
                        <span style={{ fontFamily: "Tajawal, sans-serif" }}>{service.duration}</span>
                      </div>
                    </div>
                    <Link
                      to="/booking"
                      className="flex items-center gap-2 bg-[#40635f] hover:bg-[#f8bd8e] text-white px-5 py-2.5 rounded-full text-sm transition-all duration-300"
                      style={{ fontFamily: "Tajawal, sans-serif" }}
                    >
                      احجزي الآن <ArrowLeft size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="bg-[#fdf8f4] py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-[#40635f] mb-4" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
            هل تريدين حجز موعد؟
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed" style={{ fontFamily: "Tajawal, sans-serif" }}>
            احجزي موعدكِ الآن واستمتعي بتجربة جمال لا تُنسى مع خبيراتنا المتخصصات.
          </p>
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 bg-[#40635f] hover:bg-[#355754] text-white px-10 py-4 rounded-full transition-all duration-300 hover:shadow-lg"
            style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600, fontSize: "1.05rem" }}
          >
            احجزي موعدكِ الآن <ArrowLeft size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
