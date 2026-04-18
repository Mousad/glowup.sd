import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";
import type { Category } from "../data/products";

const PRODUCTS_PER_PAGE = 8;

const categoryLabels: Record<string, string> = {
  all: "جميع المنتجات",
  haircare: "العناية بالشعر",
  bodycare: "العناية بالجسم",
  accessories: "اكسسوارات",
};

const sortOptions = [
  { value: "default", label: "الافتراضي" },
  { value: "price-asc", label: "السعر: الأقل أولاً" },
  { value: "price-desc", label: "السعر: الأعلى أولاً" },
  { value: "rating", label: "الأعلى تقييماً" },
  { value: "reviews", label: "الأكثر مراجعات" },
];

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("default");
  const [showFilter, setShowFilter] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 200]);

  const categoryParam = searchParams.get("category") || "all";

  useEffect(() => {
    setCurrentPage(1);
  }, [categoryParam, sortBy]);

  const setCategory = (cat: string) => {
    if (cat === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  let filtered = categoryParam === "all"
    ? products
    : products.filter((p) => p.category === (categoryParam as Category));

  filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "price-asc": return a.price - b.price;
      case "price-desc": return b.price - a.price;
      case "rating": return b.rating - a.rating;
      case "reviews": return b.reviews - a.reviews;
      default: return 0;
    }
  });

  const totalPages = Math.ceil(sorted.length / PRODUCTS_PER_PAGE);
  const paginated = sorted.slice((currentPage - 1) * PRODUCTS_PER_PAGE, currentPage * PRODUCTS_PER_PAGE);

  return (
    <div dir="rtl" style={{ fontFamily: "Tajawal, sans-serif" }} className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#40635f] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-white" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 4vw, 3rem)" }}>
            المتجر
          </h1>
          <p className="text-white/70 mt-2" style={{ fontFamily: "Tajawal, sans-serif" }}>
            {categoryLabels[categoryParam] || "جميع المنتجات"} · {filtered.length} منتج
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Category Tabs */}
        <div className="flex gap-3 overflow-x-auto pb-2 mb-8" style={{ scrollbarWidth: "none" }}>
          {Object.entries(categoryLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setCategory(key)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm transition-all duration-200 border ${
                categoryParam === key
                  ? "bg-[#40635f] text-white border-[#40635f]"
                  : "bg-white text-gray-600 border-[#e5e7eb] hover:border-[#40635f] hover:text-[#40635f]"
              }`}
              style={{ fontFamily: "Tajawal, sans-serif" }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filter - Desktop */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="bg-[#fdf8f4] rounded-2xl p-5 border border-[#f0ede8] sticky top-24">
              <h3 className="text-[#40635f] mb-4" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>تصفية المنتجات</h3>
              
              <div className="mb-5">
                <p className="text-gray-600 text-sm mb-3" style={{ fontFamily: "Tajawal, sans-serif" }}>التصنيف</p>
                <div className="space-y-2">
                  {Object.entries(categoryLabels).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setCategory(key)}
                      className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                        categoryParam === key ? "bg-[#40635f] text-white" : "hover:bg-[#40635f]/10 text-gray-600"
                      }`}
                      style={{ fontFamily: "Tajawal, sans-serif" }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-gray-600 text-sm mb-3" style={{ fontFamily: "Tajawal, sans-serif" }}>
                  نطاق السعر: حتى {priceRange[1]} ج.م
                </p>
                <input
                  type="range"
                  min="0"
                  max="200"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                  className="w-full accent-[#40635f]"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1" style={{ fontFamily: "Tajawal, sans-serif" }}>
                  <span>0 ج.م</span>
                  <span>200+ ج.م</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-500 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                عرض {paginated.length} من {sorted.length} منتج
              </p>
              <div className="flex gap-3 items-center">
                <button
                  onClick={() => setShowFilter(!showFilter)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-[#40635f] text-[#40635f] rounded-full text-sm"
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                >
                  <SlidersHorizontal size={16} /> تصفية
                </button>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-[#e5e7eb] rounded-full px-4 py-2 focus:outline-none focus:border-[#40635f] bg-white text-gray-600"
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mobile Filter */}
            {showFilter && (
              <div className="lg:hidden bg-[#fdf8f4] rounded-2xl p-4 mb-6 border border-[#f0ede8]">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>تصفية</h3>
                  <button onClick={() => setShowFilter(false)}>
                    <X size={18} className="text-gray-400" />
                  </button>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {Object.entries(categoryLabels).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => { setCategory(key); setShowFilter(false); }}
                      className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                        categoryParam === key ? "bg-[#40635f] text-white border-[#40635f]" : "border-gray-200 text-gray-600"
                      }`}
                      style={{ fontFamily: "Tajawal, sans-serif" }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Products Grid */}
            {paginated.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {paginated.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-gray-400" style={{ fontFamily: "Tajawal, sans-serif" }}>لا توجد منتجات في هذا النطاق</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-10 h-10 rounded-full border border-[#e5e7eb] flex items-center justify-center text-gray-600 hover:border-[#40635f] hover:text-[#40635f] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-full text-sm transition-all ${
                      currentPage === page
                        ? "bg-[#40635f] text-white"
                        : "border border-[#e5e7eb] text-gray-600 hover:border-[#40635f] hover:text-[#40635f]"
                    }`}
                    style={{ fontFamily: "Tajawal, sans-serif" }}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 rounded-full border border-[#e5e7eb] flex items-center justify-center text-gray-600 hover:border-[#40635f] hover:text-[#40635f] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
