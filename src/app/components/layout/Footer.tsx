import { Link } from "react-router";
import { Instagram, Twitter, Facebook, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#40635f] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            
            <div>
              <div className="text-white" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}>
                Glow Up
              </div>
             
            </div>
          </div>
          <p className="text-white/70 text-sm leading-relaxed mb-5" style={{ fontFamily: "Tajawal, sans-serif" }}>
            علامة تجارية سودانية فاخرة للعناية بالجمال، نصنع منتجات طبيعية تعكس جمال المرأة السودانية وثرواتها الطبيعية.
          </p>
          <div className="flex gap-3">
            {[
              { icon: Instagram, href: "#" },
              { icon: Twitter, href: "#" },
              { icon: Facebook, href: "#" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f8bd8e] flex items-center justify-center transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-[#f8bd8e] mb-4" style={{ fontFamily: "Tajawal, sans-serif" }}>روابط سريعة</h4>
          <ul className="space-y-3">
            {[
              { label: "الرئيسية", path: "/" },
              { label: "المتجر", path: "/shop" },
              { label: "الخدمات", path: "/services" },
              { label: "احجزي الآن", path: "/booking" },
              { label: "المراجعات", path: "/reviews" },
            ].map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-white/70 hover:text-[#f8bd8e] text-sm transition-colors"
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-semibold text-[#f8bd8e] mb-4" style={{ fontFamily: "Tajawal, sans-serif" }}>التصنيفات</h4>
          <ul className="space-y-3">
            {[
              "العناية بالشعر",
              "العناية بالجسم",
              "اكسسوارات",
              "العروض والتخفيضات",
              "المنتجات الجديدة",
            ].map((cat) => (
              <li key={cat}>
                <Link
                  to="/shop"
                  className="text-white/70 hover:text-[#f8bd8e] text-sm transition-colors"
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

       
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 text-center">
        <p className="text-white/50 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
          © 2026 Glow Up جميع الحقوق محفوظة.  بـ  <a href="">SoftRex</a> 
        </p>
      </div>
    </footer>
  );
}
