import { Link } from "react-router";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } =
    useCart();

  if (items.length === 0) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-white flex items-center justify-center"
        style={{ fontFamily: "Tajawal, sans-serif" }}
      >
        <div className="text-center max-w-md">
          <div className="w-28 h-28 rounded-full bg-[#fdf8f4] flex items-center justify-center mx-auto mb-6 shadow-inner">
            <ShoppingBag size={48} className="text-[#40635f]/40" />
          </div>

          <h2
            className="text-gray-800 mb-3"
            style={{
              fontFamily: "Cairo, sans-serif",
              fontWeight: 700,
              fontSize: "1.5rem",
            }}
          >
            سلتكِ فارغة
          </h2>

          <p
            className="text-gray-500 mb-8"
            style={{ fontFamily: "Tajawal, sans-serif" }}
          >
            لم تضيفي أي منتجات بعد. استعرضي متجرنا واختاري ما يناسبكِ.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#40635f] hover:bg-[#355754] text-white px-8 py-3.5 rounded-full transition-all duration-300"
            style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
          >
            تسوقي الآن <ArrowLeft size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      style={{ fontFamily: "Tajawal, sans-serif" }}
      className="min-h-screen bg-[#fdf8f4]"
    >
      {/* Header */}
      <div className="bg-[#40635f] text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h1
            style={{
              fontFamily: "Cairo, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
            }}
          >
            سلة التسوق
          </h1>
          <p className="text-white/70 mt-1">
            {totalItems} منتج في سلتكِ
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ITEMS */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const price = item.selectedSize
                ? item.selectedSize.price
                : item.product.price;

              return (
                <div
                  key={`${item.product.id}-${item.selectedSize?.price || 0}`}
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
                        style={{
                          fontFamily: "Cairo, sans-serif",
                          fontWeight: 600,
                        }}
                      >
                        {item.product.name}
                      </h3>
                    </Link>

                    {item.selectedSize && (
                      <span className="inline-block text-xs bg-[#40635f]/10 text-[#40635f] px-2 py-0.5 rounded-full mt-1">
                        {item.selectedSize.label}
                      </span>
                    )}

                    {/* Quantity + Price */}
                    <div className="flex items-center justify-between mt-3">
                      
                      {/* Qty */}
                      <div className="flex items-center gap-2 bg-[#fdf8f4] rounded-full px-2 py-1 border border-[#f0ede8]">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity - 1,
                              item.selectedSize?.price
                            )
                          }
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#40635f]/10 text-[#40635f] rounded-full"
                        >
                          <Minus size={14} />
                        </button>

                        <span
                          className="w-6 text-center text-sm"
                          style={{
                            fontFamily: "Cairo, sans-serif",
                            fontWeight: 600,
                          }}
                        >
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1,
                              item.selectedSize?.price
                            )
                          }
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#40635f]/10 text-[#40635f] rounded-full"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Price */}
                      <div
                        className="text-[#40635f]"
                        style={{
                          fontFamily: "Cairo, sans-serif",
                          fontWeight: 700,
                          fontSize: "1.1rem",
                        }}
                      >
                        {price * item.quantity} ج.م
                      </div>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() =>
                      removeFromCart(
                        item.product.id,
                        item.selectedSize?.price
                      )
                    }
                    className="w-9 h-9 rounded-full hover:bg-red-50 flex items-center justify-center text-gray-300 hover:text-red-400 transition-colors shrink-0"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* SUMMARY */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#f0ede8] sticky top-24">
              <h3
                className="text-[#40635f] mb-5"
                style={{
                  fontFamily: "Cairo, sans-serif",
                  fontWeight: 700,
                  fontSize: "1.2rem",
                }}
              >
                ملخص الطلب
              </h3>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>المنتجات ({totalItems})</span>
                  <span>{totalPrice} ج.م</span>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>رسوم الشحن</span>
                  <span className="text-green-600">
                    {totalPrice >= 200 ? "مجاني" : "15 ج.م"}
                  </span>
                </div>

                {totalPrice < 200 && (
                  <div className="bg-[#f8bd8e]/10 rounded-xl p-3 text-xs text-[#40635f]">
                    أضيفي {200 - totalPrice} ج.م للحصول على شحن مجاني!
                  </div>
                )}

                <div className="border-t border-[#f0ede8] pt-3 flex justify-between">
                  <span className="font-bold">الإجمالي</span>
                  <span className="text-[#40635f] font-bold text-lg">
                    {totalPrice >= 200 ? totalPrice : totalPrice + 15} ج.م
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full text-center bg-[#40635f] text-white py-3.5 rounded-full"
              >
                إتمام الطلب
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}