import { useState } from "react";
import { useParams, Link } from "react-router";
import { ShoppingBag, Star, Heart, ChevronRight, Check, Minus, Plus, ArrowLeft } from "lucide-react";
import { products, getRelatedProducts } from "../data/products";
import type { SizeOption } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState<SizeOption | undefined>(
    product?.sizes?.[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <div dir="rtl" className="min-h-screen flex items-center justify-center" style={{ fontFamily: "Tajawal, sans-serif" }}>
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <p className="text-gray-500 mb-6">المنتج غير موجود</p>
          <Link to="/shop" className="bg-[#40635f] text-white px-6 py-3 rounded-full">
            العودة للمتجر
          </Link>
        </div>
      </div>
    );
  }

  const related = getRelatedProducts(product.id, product.category);
  const price = selectedSize ? selectedSize.price : product.price;
  const images = [product.image, product.image, product.image];

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div dir="rtl" style={{ fontFamily: "Tajawal, sans-serif" }} className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-[#fdf8f4] border-b border-[#f0ede8] py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-[#40635f]">الرئيسية</Link>
          <ChevronRight size={14} className="rotate-180" />
          <Link to="/shop" className="hover:text-[#40635f]">المتجر</Link>
          <ChevronRight size={14} className="rotate-180" />
          <span className="text-[#40635f]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="rounded-3xl overflow-hidden shadow-lg aspect-square mb-4">
              <img
                src={images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImg === i ? "border-[#40635f]" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            {/* Badge */}
            {product.badge && (
              <span className="inline-block bg-[#40635f] text-white text-xs px-3 py-1 rounded-full mb-3">
                {product.badge}
              </span>
            )}

            <h1
              className="text-gray-900 mb-3"
              style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "clamp(1.4rem, 3vw, 2rem)" }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className={star <= Math.round(product.rating) ? "fill-[#f8bd8e] text-[#f8bd8e]" : "text-gray-200"}
                  />
                ))}
              </div>
              <span className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>
                {product.rating}
              </span>
              <span className="text-gray-400 text-sm">({product.reviews} مراجعة)</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span
                className="text-[#40635f]"
                style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "2rem" }}
              >
                {price} ج.م
              </span>
              {product.sizes && (
                <span className="text-gray-400 text-sm mr-2" style={{ fontFamily: "Tajawal, sans-serif" }}>
                  (السعر يختلف حسب الحجم)
                </span>
              )}
            </div>

            {/* Size Selection */}
            {product.sizes && (
              <div className="mb-6">
                <p className="text-gray-700 mb-3" style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 500 }}>
                  اختاري الحجم:
                </p>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size.label}
                      onClick={() => setSelectedSize(size)}
                      className={`flex flex-col items-center px-4 py-3 rounded-xl border-2 transition-all ${
                        selectedSize?.label === size.label
                          ? "border-[#40635f] bg-[#40635f]/5"
                          : "border-gray-200 hover:border-[#40635f]/40"
                      }`}
                    >
                      <span
                        className={`text-sm ${selectedSize?.label === size.label ? "text-[#40635f]" : "text-gray-600"}`}
                        style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 500 }}
                      >
                        {size.label}
                      </span>
                      <span
                        className={`text-xs mt-0.5 ${selectedSize?.label === size.label ? "text-[#40635f]" : "text-gray-400"}`}
                        style={{ fontFamily: "Tajawal, sans-serif" }}
                      >
                        {size.price} ج.م
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-gray-700 mb-3" style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 500 }}>الكمية:</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 bg-[#fdf8f4] rounded-full px-2 py-1 border border-[#f0ede8]">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#40635f]/10 text-[#40635f] transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center text-gray-800" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#40635f]/10 text-[#40635f] transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <span className="text-gray-500 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                  الإجمالي: {price * quantity} ج.م
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full transition-all duration-300 ${
                  added
                    ? "bg-green-500 text-white"
                    : "bg-[#40635f] hover:bg-[#355754] text-white hover:shadow-lg"
                }`}
                style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
              >
                {added ? <Check size={20} /> : <ShoppingBag size={20} />}
                {added ? "تمت الإضافة بنجاح!" : "أضفي للسلة"}
              </button>
              <button
                onClick={() => setLiked(!liked)}
                className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ${
                  liked ? "border-red-400 bg-red-50" : "border-gray-200 hover:border-[#40635f]/40"
                }`}
              >
                <Heart size={20} className={liked ? "fill-red-400 text-red-400" : "text-gray-400"} />
              </button>
            </div>

            {/* Description */}
            <div className="bg-[#fdf8f4] rounded-2xl p-5 mb-5 border border-[#f0ede8]">
              <h3 className="text-[#40635f] mb-3" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>وصف المنتج</h3>
              <p className="text-gray-600 leading-relaxed" style={{ fontFamily: "Tajawal, sans-serif" }}>
                {product.description}
              </p>
            </div>

            {/* Details */}
            <div>
              <h3 className="text-[#40635f] mb-3" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>المميزات الرئيسية</h3>
              <ul className="space-y-2">
                {product.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <Check size={16} className="text-[#40635f] mt-0.5 shrink-0" />
                    <span style={{ fontFamily: "Tajawal, sans-serif" }}>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.5rem" }}>
                منتجات ذات صلة
              </h2>
              <Link
                to="/shop"
                className="flex items-center gap-1 text-[#40635f] hover:text-[#f8bd8e] transition-colors text-sm"
                style={{ fontFamily: "Tajawal, sans-serif" }}
              >
                عرض الكل <ArrowLeft size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
