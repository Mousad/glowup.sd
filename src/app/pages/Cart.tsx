import { Link } from "react-router";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

 

  return (
    <div dir="rtl" style={{ fontFamily: "Tajawal, sans-serif" }} className="min-h-screen bg-[#fdf8f4]">
      <div className="bg-[#40635f] text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
            سلة التسوق
          </h1>
          <p className="text-white/70 mt-1">{totalItems} منتج في سلتكِ</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const price = item.selectedSize ? item.selectedSize.price : item.product.price;
              const key = `${item.product.id}-${item.selectedSize?.label || ""}`;
              return (
                <div
                  key={key}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-[#f0ede8] flex gap-4 items-center"
                >
                  {/* Image */}
                  <Link to={`/product/${item.product.id}`}>
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover shrink-0"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.product.id}`}>
                      <h3
                        className="text-gray-800 hover:text-[#40635f] transition-colors line-clamp-1"
                        style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}
                      >
                        {item.product.name}
                      </h3>
                    </Link>
                    {item.selectedSize && (
                      <span className="inline-block text-xs bg-[#40635f]/10 text-[#40635f] px-2 py-0.5 rounded-full mt-1">
                        {item.selectedSize.label}
                      </span>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity */}
                      <div className="flex items-center gap-2 bg-[#fdf8f4] rounded-full px-2 py-1 border border-[#f0ede8]">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1, item.selectedSize?.label)
                          }
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#40635f]/10 text-[#40635f] transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center text-sm" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1, item.selectedSize?.label)
                          }
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#40635f]/10 text-[#40635f] transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      {/* Price */}
                      <div className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.1rem" }}>
                        {price * item.quantity} ر.س
                      </div>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedSize?.label)}
                    className="w-9 h-9 rounded-full hover:bg-red-50 flex items-center justify-center text-gray-300 hover:text-red-400 transition-colors shrink-0"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#f0ede8] sticky top-24">
              <h3 className="text-[#40635f] mb-5" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}>
                ملخص الطلب
              </h3>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm text-gray-600">
                  <span style={{ fontFamily: "Tajawal, sans-serif" }}>المنتجات ({totalItems})</span>
                  <span style={{ fontFamily: "Cairo, sans-serif" }}>{totalPrice} ج.م</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span style={{ fontFamily: "Tajawal, sans-serif" }}>رسوم الشحن</span>
                  <span className="text-green-600" style={{ fontFamily: "Tajawal, sans-serif" }}>
                    {totalPrice >= 200 ? "مجاني" : "15 ج.م"}
                  </span>
                </div>
                {totalPrice < 200 && (
                  <div className="bg-[#f8bd8e]/10 rounded-xl p-3 text-xs text-[#40635f]" style={{ fontFamily: "Tajawal, sans-serif" }}>
                    أضيفي {200 - totalPrice} .ج.م للحصول على شحن مجاني!
                  </div>
                )}
                <div className="border-t border-[#f0ede8] pt-3 flex justify-between">
                  <span className="text-gray-800" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>الإجمالي</span>
                  <span className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}>
                    {totalPrice >= 200 ? totalPrice : totalPrice + 15} ج.م
                  </span>
                </div>
              </div>

              {/* Promo */}
              <div className="mb-5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="كود الخصم"
                    className="flex-1 px-3 py-2.5 rounded-xl border border-[#e5e7eb] text-sm focus:outline-none focus:border-[#40635f]"
                    style={{ fontFamily: "Tajawal, sans-serif" }}
                  />
                  <button
                    className="px-4 py-2.5 bg-[#f8bd8e] hover:bg-[#f0a96a] text-white rounded-xl text-sm transition-colors"
                    style={{ fontFamily: "Tajawal, sans-serif" }}
                  >
                    تطبيق
                  </button>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full text-center bg-[#40635f] hover:bg-[#355754] text-white py-3.5 rounded-full transition-all duration-300 hover:shadow-lg"
                style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
              >
                إتمام الطلب
              </Link>

              <Link
                to="/shop"
                className="block w-full text-center mt-3 text-[#40635f] hover:text-[#f8bd8e] text-sm transition-colors"
                style={{ fontFamily: "Tajawal, sans-serif" }}
              >
                متابعة التسوق
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
