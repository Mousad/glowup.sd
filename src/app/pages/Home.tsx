import { useRef } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Truck,
  Shield,
  RefreshCw,
  Headphones,
  Star,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Twitter,
} from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { getFeaturedProducts, getBestSellers } from "../data/products";

const heroImage = "https://images.unsplash.com/photo-1762522916979-5c80f3f5b0cd?w=1400&q=80";
const aboutImage = "https://images.unsplash.com/photo-1612833833572-4f2709907bc4?w=800&q=80";
const offerImage = "https://images.unsplash.com/photo-1710196598595-7dcfd465bd77?w=1200&q=80";

const categories = [
  {
    id: "haircare",
    name: "العناية بالشعر",
    en: "Haircare",
    image: "https://images.unsplash.com/photo-1754211568488-f8481375d6fb?w=600&q=80",
    count: 10,
  },
  {
    id: "bodycare",
    name: "العناية بالجسم",
    en: "Body Care",
    image: "https://images.unsplash.com/photo-1760647422523-f532034a49ce?w=600&q=80",
    count: 10,
  },
  {
    id: "accessories",
    name: "اكسسوارات",
    en: "Accessories",
    image: "https://images.unsplash.com/photo-1775135946288-ab8f63edff52?w=600&q=80",
    count: 10,
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1762522916979-5c80f3f5b0cd?w=400&q=80",
  "https://images.unsplash.com/photo-1612833833572-4f2709907bc4?w=400&q=80",
  "https://images.unsplash.com/photo-1710196598595-7dcfd465bd77?w=400&q=80",
  "https://images.unsplash.com/photo-1770301410072-f6ef6dad65b2?w=400&q=80",
  "https://images.unsplash.com/photo-1772191530787-b9546da02fbc?w=400&q=80",
  "https://images.unsplash.com/photo-1699373381541-8508168f82ca?w=400&q=80",
  "https://images.unsplash.com/photo-1607835017779-c176b83b2dd8?w=400&q=80",
  "https://images.unsplash.com/photo-1679307658813-da95b901ecd9?w=400&q=80",
];

const deliveryFeatures = [
  { icon: Truck, title: "توصيل " },
  { icon: Shield, title: "الامان" },
  { icon: Headphones, title: "دعم 24/7"},
];

const testimonials = [
  {
    name: "سارة أحمد",
    text: "منتجات رائعة جداً! شعري تحسن كثيراً بعد استخدام ماسك الكولاجين.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1612833833572-4f2709907bc4?w=80&q=80",
  },
  {
    name: "فاطمة عمر",
    text: "أفضل علامة تجارية سودانية للعناية بالجمال، منتجاتهم طبيعية وفعالة.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1710196598595-7dcfd465bd77?w=80&q=80",
  },
  {
    name: "منى خالد",
    text: "زيت الجسم بالياسمين رائحته سحرية والبشرة ناعمة جداً بعده.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1762522916979-5c80f3f5b0cd?w=80&q=80",
  },
  {
    name: "منى خالد",
    text: "زيت الجسم بالياسمين رائحته سحرية والبشرة ناعمة جداً بعده.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1762522916979-5c80f3f5b0cd?w=80&q=80",
  },
];

export function Home() {
  const featuredProducts = getFeaturedProducts();
  const bestSellers = getBestSellers();
  const bestSellerRef = useRef<HTMLDivElement>(null);

  const scrollBestSeller = (dir: "left" | "right") => {
    if (bestSellerRef.current) {
      bestSellerRef.current.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });
    }
  };

  const galleryRef = useRef<HTMLDivElement>(null);
  const scrollGallery = (dir: "left" | "right") => {
    if (galleryRef.current) {
      galleryRef.current.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });
    }
  };

  return (
    <div dir="rtl" style={{ fontFamily: "Tajawal, sans-serif" }}>
      {/* ============ HERO ============ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <img
          src={heroImage}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="max-w-lg">
            <div className="inline-block bg-[#f8bd8e]/20 backdrop-blur-sm border border-[#f8bd8e]/40 text-[#f8bd8e] px-4 py-1.5 rounded-full text-sm mb-6">
               الجمال السوداني الأصيل
            </div>
            <h1
              className="text-white mb-6 leading-tight"
              style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.3 }}
            >
              اكتشفي سر
              <br />
              <span className="text-[#f8bd8e]">التألق الحقيقي</span>
            </h1>
            <p className="text-white/80 mb-8 text-lg leading-relaxed" style={{ fontFamily: "Tajawal, sans-serif" }}>
              منتجات طبيعية فاخرة مستوحاة من ثروات السودان الطبيعية، تجربة جمال استثنائية لكل امرأة تستحق الأفضل.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#f8bd8e] hover:bg-[#f0a96a] text-white px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
              >
                تسوقي الآن
                <ArrowLeft size={18} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/40 text-white px-8 py-3.5 rounded-full hover:bg-white/20 transition-all duration-300"
                style={{ fontFamily: "Tajawal, sans-serif" }}
              >
                خدماتنا
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Stats */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-8 py-4">
          {[
            { num: "5K+", label: "عميلة سعيدة" },
            { num: "30+", label: "منتج فاخر" },
            { num: "4.9", label: "تقييم عام" },
          ].map((stat) => (
            <div key={stat.label} className="text-center text-white">
              <div style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.4rem", color: "#f8bd8e" }}>
                {stat.num}
              </div>
              <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.7)" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
        <div className="bg-[#40635f] text-white text-center py-2 text-sm">
        <span>🎁 شحن مجاني للطلبات فوق 200 جنية | كود الخصم GLO249</span>
      </div>

      {/* ============ CATEGORIES ============ */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-[#f8bd8e] text-sm tracking-wider uppercase" style={{ fontFamily: "Tajawal, sans-serif" }}>
            تصنيفاتنا
          </span>
          <h2 className="text-[#40635f] mt-2" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
            اختاري ما يناسبكِ
          </h2>
        </div>
       <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
  {categories.map((cat, index) => (
    <Link
      key={cat.id}
      to={`/shop?category=${cat.id}`}
      className={`group relative rounded-3xl overflow-hidden aspect-[4/5] shadow-md hover:shadow-xl transition-all duration-500
        ${index === 2 ? "col-span-2 mx-auto w-[50%]" : ""}
      `}
    >
      <img
        src={cat.image}
        alt={cat.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#40635f]/80 via-transparent to-transparent" />

      <div className="absolute bottom-0 right-0 left-0 p-6">
        <div className="text-[#f8bd8e] text-xs mb-1" style={{ fontFamily: "Tajawal, sans-serif" }}>
          {cat.en}
        </div>

        <h3 className="text-white" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.4rem" }}>
          {cat.name}
        </h3>

        <div className="flex items-center justify-between mt-3">
          <span className="text-white/70 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
            {cat.count} منتج
          </span>

          <div className="w-8 h-8 rounded-full bg-[#f8bd8e] flex items-center justify-center group-hover:bg-white transition-colors">
            <ArrowLeft size={16} className="text-white group-hover:text-[#40635f] transition-colors" />
          </div>
        </div>
      </div>
    </Link>
  ))}
</div>
      </section>

      {/* ============ FEATURED PRODUCTS ============ */}
    


      <section className="py-10 bg-[#fdf8f4]">
  <div className="max-w-2xl mx-auto px-4 sm:px-6">
    
    <div className="flex items-center justify-between mb-10">
      <div>
        <h2
          className="text-[#40635f] mt-1"
          style={{
            fontFamily: "Cairo, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
          }}
        >
          منتجات مميزة
        </h2>
      </div>

      <Link
        to="/shop"
        className="flex items-center gap-2 text-[#40635f] hover:text-[#f8bd8e] transition-colors text-sm"
        style={{ fontFamily: "Tajawal, sans-serif" }}
      >
        عرض كل المنتجات <ArrowLeft size={16} />
      </Link>
    </div>

    <div className="flex justify-center">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl">
        {featuredProducts.map((product, index) => (
          <div
            key={product.id}
            className={`${
              index === 4
                ? "col-span-2 mx-auto w-[40%] sm:col-span-1 sm:w-full"
                : ""
            }`}
          >
            <ProductCard product={product}  />
          </div>
        ))}
      </div>
    </div>

  </div>
</section>

      {/* ============ OFFERS BANNER ============ */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <img src={offerImage} alt="Offer" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#40635f]/85 to-[#40635f]/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
            <div className="max-w-md">
              <div className="inline-block bg-[#f8bd8e] text-white px-4 py-1 rounded-full text-sm mb-4" style={{ fontFamily: "Tajawal, sans-serif" }}>
                 عرض محدود
              </div>
              <h2 className="text-white mb-4" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 4vw, 3rem)", lineHeight: 1.3 }}>
                خصم 25% على
                <br />
                جميع منتجات الجسم
              </h2>
              <p className="text-white/80 mb-6" style={{ fontFamily: "Tajawal, sans-serif" }}>
                لفترة محدودة! استمتعي بأفخر منتجات العناية بالجسم بأسعار لا تصدق.
              </p>
              <div className="flex gap-4 items-center">
                <Link
                  to="/shop?category=bodycare"
                  className="bg-[#f8bd8e] hover:bg-[#f0a96a] text-white px-8 py-3 rounded-full transition-all duration-300"
                  style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
                >
                  تسوقي الآن
                </Link>
                <div className="text-white">
                  <div style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}>ينتهي خلال</div>
                  <div className="flex gap-2 mt-1">
                    {["02", "14", "35"].map((t, i) => (
                      <div key={i} className="bg-white/20 backdrop-blur-sm rounded-lg px-2 py-1 text-center min-w-[40px]">
                        <div style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>{t}</div>
                        <div style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.7)" }}>
                          {i === 0 ? "يوم" : i === 1 ? "ساعة" : "دقيقة"}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ DELIVERY FEATURES ============ */}
      <section className="py-7 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
          {deliveryFeatures.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="text-center p-6 rounded-2xl border border-[#f0ede8] hover:border-[#40635f]/20 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-[#40635f]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#40635f] transition-colors">
                <Icon size={24} className="text-[#40635f] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-[#40635f] mb-1" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600, fontSize: "0.95rem" }}>
                {title}
              </h3>
              <p className="text-gray-500 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ BEST SELLERS ============ */}
      <section className="py-10 bg-[#ffffff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-[#40635f] mt-1" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
                الأكثر مبيعاً
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scrollBestSeller("right")}
                className="w-10 h-10 rounded-full border border-[#40635f] text-[#40635f] hover:bg-[#40635f] hover:text-white flex items-center justify-center transition-all"
              >
                <ChevronRight size={20} />
              </button>
              <button
                onClick={() => scrollBestSeller("left")}
                className="w-10 h-10 rounded-full border border-[#40635f] text-[#40635f] hover:bg-[#40635f] hover:text-white flex items-center justify-center transition-all"
              >
                <ChevronLeft size={20} />
              </button>
            </div>
          </div>
          <div
            ref={bestSellerRef}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-4"
            style={{ scrollbarWidth: "none" }}
          >
            {bestSellers.map((product) => (
              <div key={product.id} className="min-w-[180px] max-w-[200px]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
              <img src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSP3B0xkgz5xR7ljrlL8JjCPisAIj3pnvVBYqXenyDyd7KiCh-K" alt="About" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#40635f] text-white rounded-2xl p-6 shadow-xl max-w-[180px]">
              <div style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "2rem", color: "#f8bd8e" }}>
                5K+
              </div>
              <div className="text-white/80 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                عميلة تثق بنا
              </div>
            </div>
          </div>
          <div>
            <span className="text-[#f8bd8e] text-sm tracking-wider" style={{ fontFamily: "Tajawal, sans-serif" }}>
              من نحن
            </span>
            <h2
              className="text-[#40635f] mt-2 mb-5"
              style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "clamp(1.8rem, 3vw, 2.5rem)", lineHeight: 1.3 }}
            >
              قصة Glow Up
              <br />
              <span className="text-gray-800">وراءها شغف حقيقي</span>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed" style={{ fontFamily: "Tajawal, sans-serif" }}>
              بدأت Glow Up من فكرة بسيطة: أن المرأة السودانية تستحق منتجات تعكس جمالها الحقيقي وثروات أرضها الغنية.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed" style={{ fontFamily: "Tajawal, sans-serif" }}>
              كل منتج نصنعه يحمل روح السودان، من زيت الحبة السوداء إلى مسك النيل، نجمع بين الحكمة التقليدية والعلم الحديث لنقدم لكِ الأفضل.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { num: "100%", label: "طبيعي" },
                { num: "3+", label: "سنوات خبرة" },
                { num: "30+", label: "منتج" },
                { num: "4.9★", label: "تقييم العملاء" },
              ].map((item) => (
                <div key={item.label} className="bg-[#fdf8f4] rounded-2xl p-4 border border-[#f0ede8]">
                  <div className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.5rem" }}>
                    {item.num}
                  </div>
                  <div className="text-gray-500 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>{item.label}</div>
                </div>
              ))}
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#40635f] hover:bg-[#355754] text-white px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg"
              style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
            >
              اعرفي أكثر عنا <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section className="py-9 bg-[#ffffff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-[#40635f] mt-1" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
                لحظات من عالم Glow Up
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scrollGallery("right")}
                className="w-10 h-10 rounded-full border border-[#40635f] text-[#40635f] hover:bg-[#40635f] hover:text-white flex items-center justify-center transition-all"
              >
                <ChevronRight size={20} />
              </button>
              <button
                onClick={() => scrollGallery("left")}
                className="w-10 h-10 rounded-full border border-[#40635f] text-[#40635f] hover:bg-[#40635f] hover:text-white flex items-center justify-center transition-all"
              >
                <ChevronLeft size={20} />
              </button>
            </div>
          </div>
          <div
            ref={galleryRef}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-4"
            style={{ scrollbarWidth: "none" }}
          >
            {galleryImages.map((img, i) => (
              <div key={i} className="min-w-[240px] h-[300px] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <span className="text-[#f8bd8e] text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>آراء العملاء</span>
          <h2 className="text-[#40635f] mt-1" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
            ماذا تقولن عنا؟
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 shadow-sm border border-[#f0ede8] hover:shadow-md transition-shadow">
              <div className="flex mb-4">

                <div className="flex items-center gap-3">
                <img src={t.image} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <div className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600, fontSize: "0.9rem" }}>{t.name}</div>
                  <div className="text-gray-400 text-xs" style={{ fontFamily: "Tajawal, sans-serif" }}>عميلة مميزة</div>
                </div>
              </div>
               
              </div>
              
              <p className="text-gray-600 mb-5 leading-relaxed" style={{ fontFamily: "Tajawal, sans-serif" }}>
                "{t.text}"
              </p>
              
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 text-[#40635f] hover:text-[#f8bd8e] transition-colors"
            style={{ fontFamily: "Tajawal, sans-serif" }}
          >
            قراءة كل المراجعات <ArrowLeft size={16} />
          </Link>
        </div>
      </section>

      {/* ============ SOCIAL SECTION ============ */}
      <section className="py-7 bg-[#40635f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-white" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
              تابعينا على وسائل التواصل
            </h2>
            <p className="text-white/70 mt-2" style={{ fontFamily: "Tajawal, sans-serif" }}>كوني جزءاً من مجتمع Glow Up</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-3 gap-2">
            {[
              { icon: Instagram, platform: "انستقرام", handle: "glowup.sd@", color: "#E1306C", followers: "15.3K" },
              { icon: Twitter, platform: "تويتر", handle: "glowup.sd@", color: "#1DA1F2", followers: "15K" },
              { icon: "tiktok", platform: "تيك توك", handle: "glowup.sd@", color: "#010101", followers: "30K" },
            ].map((social, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                  {social.icon === "tiktok" ? (
                    <span className="text-2xl text-white">♪</span>
                  ) : (
                    <social.icon size={28} className="text-white" />
                  )}
                </div>
                <div className="text-[#f8bd8e]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.4rem" }}>
                  {social.followers}
                </div>
                <div className="text-white" style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600, marginBottom: "4px" }}>
                  {social.platform}
                </div>
                <div className="text-white/60 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>{social.handle}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MAP & CONTACT ============ */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-[#40635f] mt-1" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
            تواصلي معنا
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Map placeholder */}
          <div className="rounded-3xl overflow-hidden h-[380px] shadow-lg bg-[#f0ede8] flex items-center justify-center relative">
            <div className="absolute inset-0 bg-[#e8f4f0]">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-[#40635f] flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <MapPin size={28} className="text-white" />
                  </div>
                  <p className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.1rem" }}>
                     مصر - القاهرة 
                  </p>
                  <p className="text-gray-500 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}> المهندسين  </p>
                  <div className="mt-4 inline-block bg-[#40635f] text-white px-4 py-2 rounded-full text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                    📍 الموقع على الخريطة
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-[#fdf8f4] rounded-2xl p-6 border border-[#f0ede8]">
              <h3 className="text-[#40635f] mb-4" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>معلومات التواصل</h3>
              {[
                { icon: MapPin, label: "العنوان", value: "مصر - القاهرة  - المهندسين " },
                { icon: Phone, label: "الهاتف", value: "+20 1500 000 000" },
                { icon: Mail, label: "البريد الإلكتروني", value: "hello@glowup.sd" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4 py-3 border-b border-[#f0ede8] last:border-0">
                  <div className="w-10 h-10 rounded-full bg-[#40635f]/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-[#40635f]" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs" style={{ fontFamily: "Tajawal, sans-serif" }}>{label}</div>
                    <div className="text-gray-700 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>
           
          </div>
        </div>
      </section>
    </div>
  );
}