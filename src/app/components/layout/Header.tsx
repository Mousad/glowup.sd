import { useState } from "react";
import { Link, useLocation } from "react-router";
import { ShoppingBag, Menu, X, Search, Heart } from "lucide-react";
import { useCart } from "../../context/CartContext";

const navLinks = [
  { label: "الرئيسية", path: "/" },
  { label: "المتجر", path: "/shop" },
  { label: "الخدمات", path: "/services" },
  { label: "الحجز", path: "/booking" },
  { label: "المراجعات", path: "/reviews" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-[#f0ede8]">
      {/* Top bar */}
      <div className="bg-[#40635f] text-white text-center py-2 text-sm">
        <span>🎁 شحن مجاني للطلبات فوق 200 جنية | كود الخصم GLO249</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-[#40635f] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
           
            <div>
              <div className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.2rem", lineHeight: 1.2 }}>
                Glow Up
              </div>
            
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm transition-colors hover:text-[#40635f] relative ${
                  location.pathname === link.path
                    ? "text-[#40635f] font-medium"
                    : "text-gray-600"
                }`}
                style={{ fontFamily: "Tajawal, sans-serif" }}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="absolute -bottom-1 right-0 left-0 h-0.5 bg-[#f8bd8e] rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            

            <button className="p-2 text-gray-600 hover:text-[#40635f] transition-colors hidden sm:block">
              <Heart size={20} />
            </button>
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-[#40635f] transition-colors">
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -left-0.5 w-4 h-4 bg-[#f8bd8e] text-white text-xs rounded-full flex items-center justify-center" style={{ fontSize: "0.6rem" }}>
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Search Bar */}
       
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#f0ede8] px-4 py-4 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block py-3 border-b border-[#f5f5f5] text-sm ${
                location.pathname === link.path ? "text-[#40635f] font-medium" : "text-gray-700"
              }`}
              style={{ fontFamily: "Tajawal, sans-serif" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
