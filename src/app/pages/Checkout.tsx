import { useState } from "react";
import { Link } from "react-router";
import { CheckCircle, ChevronRight, MapPin, Phone, User, Building2 } from "lucide-react";
import { useCart } from "../context/CartContext";

const cities = [
  "الخرطوم", "أم درمان", "الخرطوم بحري", "بورتسودان", "كسلا",
  "القضارف", "مدني", "الأبيض", "نيالا", "الفاشر",
];

export function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
    paymentMethod: "cod",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const shipping = totalPrice >= 200 ? 0 : 15;
  const total = totalPrice + shipping;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "الاسم مطلوب";
    if (!form.phone.trim()) newErrors.phone = "رقم الهاتف مطلوب";
    if (!form.address.trim()) newErrors.address = "العنوان مطلوب";
    if (!form.city) newErrors.city = "المدينة مطلوبة";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      setOrderPlaced(true);
      clearCart();
    }
  };

  const update = (key: string, val: string) => {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: "" }));
  };

  if (orderPlaced) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#fdf8f4] flex items-center justify-center px-4" style={{ fontFamily: "Tajawal, sans-serif" }}>
        <div className="text-center max-w-md">
          <div className="w-28 h-28 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={56} className="text-green-500" />
          </div>
          <h1 className="text-[#40635f] mb-4" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "2rem" }}>
            تم تأكيد طلبكِ! 
          </h1>
          <p className="text-gray-600 mb-2 leading-relaxed" style={{ fontFamily: "Tajawal, sans-serif" }}>
            شكراً لكِ {form.name}! تم استلام طلبكِ بنجاح وسيتم التواصل معكِ قريباً.
          </p>
          <p className="text-gray-500 text-sm mb-8" style={{ fontFamily: "Tajawal, sans-serif" }}>
            رقم الطلب: #GU{Math.floor(Math.random() * 90000) + 10000}
          </p>
          <div className="bg-white rounded-2xl p-5 border border-[#f0ede8] mb-6 text-right">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500" style={{ fontFamily: "Tajawal, sans-serif" }}>قيمة الطلب</span>
              <span className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>{total} ج.م</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500" style={{ fontFamily: "Tajawal, sans-serif" }}>طريقة الدفع</span>
              <span className="text-gray-700" style={{ fontFamily: "Tajawal, sans-serif" }}>
                {form.paymentMethod === "cod" ? "الدفع عند الاستلام" : "بطاقة ائتمانية"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500" style={{ fontFamily: "Tajawal, sans-serif" }}>العنوان</span>
              <span className="text-gray-700 text-left" style={{ fontFamily: "Tajawal, sans-serif" }}>{form.address}، {form.city}</span>
            </div>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#40635f] hover:bg-[#355754] text-white px-8 py-3.5 rounded-full transition-all duration-300"
            style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
          >
            متابعة التسوق
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div dir="rtl" className="min-h-screen bg-white flex items-center justify-center" style={{ fontFamily: "Tajawal, sans-serif" }}>
        <div className="text-center">
          <p className="text-gray-500 mb-6">لا توجد منتجات في سلتكِ</p>
          <Link to="/shop" className="bg-[#40635f] text-white px-6 py-3 rounded-full">
            تسوقي الآن
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" style={{ fontFamily: "Tajawal, sans-serif" }} className="min-h-screen bg-[#fdf8f4]">
      {/* Header */}
      <div className="bg-[#40635f] text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
            إتمام الطلب
          </h1>
          {/* Steps */}
          <div className="flex items-center gap-3 mt-4">
            {[{ n: 1, label: "بيانات التوصيل" }, { n: 2, label: "مراجعة الطلب" }].map(({ n, label }) => (
              <div key={n} className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-sm transition-all ${
                    step >= n ? "bg-[#f8bd8e] text-white" : "bg-white/20 text-white/50"
                  }`}
                  style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}
                >
                  {n}
                </div>
                <span className={`text-sm ${step >= n ? "text-white" : "text-white/50"}`} style={{ fontFamily: "Tajawal, sans-serif" }}>
                  {label}
                </span>
                {n < 2 && <ChevronRight size={14} className="text-white/30 rotate-180" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#f0ede8]">
                <h2 className="text-[#40635f] mb-6" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}>
                  بيانات التوصيل
                </h2>
                <div className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-gray-700 mb-2 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                      <User size={14} className="inline ml-1" /> الاسم الكامل
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="أدخلي اسمكِ الكامل"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
                        errors.name ? "border-red-400" : "border-[#e5e7eb] focus:border-[#40635f]"
                      }`}
                      style={{ fontFamily: "Tajawal, sans-serif" }}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1" style={{ fontFamily: "Tajawal, sans-serif" }}>{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-gray-700 mb-2 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                      <Phone size={14} className="inline ml-1" /> رقم الهاتف
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      placeholder="+249 9XX XXX XXX"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
                        errors.phone ? "border-red-400" : "border-[#e5e7eb] focus:border-[#40635f]"
                      }`}
                      style={{ fontFamily: "Tajawal, sans-serif" }}
                      dir="ltr"
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1" style={{ fontFamily: "Tajawal, sans-serif" }}>{errors.phone}</p>}
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-gray-700 mb-2 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                      <Building2 size={14} className="inline ml-1" /> المدينة
                    </label>
                    <select
                      value={form.city}
                      onChange={(e) => update("city", e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors bg-white ${
                        errors.city ? "border-red-400" : "border-[#e5e7eb] focus:border-[#40635f]"
                      }`}
                      style={{ fontFamily: "Tajawal, sans-serif" }}
                    >
                      <option value="">اختاري المدينة</option>
                      {cities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {errors.city && <p className="text-red-400 text-xs mt-1" style={{ fontFamily: "Tajawal, sans-serif" }}>{errors.city}</p>}
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-gray-700 mb-2 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                      <MapPin size={14} className="inline ml-1" /> العنوان بالتفصيل
                    </label>
                    <textarea
                      value={form.address}
                      onChange={(e) => update("address", e.target.value)}
                      placeholder="الحي، الشارع، رقم المبنى..."
                      rows={3}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors resize-none ${
                        errors.address ? "border-red-400" : "border-[#e5e7eb] focus:border-[#40635f]"
                      }`}
                      style={{ fontFamily: "Tajawal, sans-serif" }}
                    />
                    {errors.address && <p className="text-red-400 text-xs mt-1" style={{ fontFamily: "Tajawal, sans-serif" }}>{errors.address}</p>}
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-gray-700 mb-2 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                      ملاحظات (اختياري)
                    </label>
                    <textarea
                      value={form.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      placeholder="أي تعليمات خاصة للتوصيل..."
                      rows={2}
                      className="w-full px-4 py-3 rounded-xl border border-[#e5e7eb] text-sm focus:outline-none focus:border-[#40635f] transition-colors resize-none"
                      style={{ fontFamily: "Tajawal, sans-serif" }}
                    />
                  </div>

                  {/* Payment */}
                  <div>
                    <label className="block text-gray-700 mb-3 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                      طريقة الدفع
                    </label>
                    <div className="space-y-3">
                      {[
                        { value: "cod", label: "الدفع عند الاستلام", icon: "💰" },
                        { value: "card", label: "بطاقة ائتمانية / مدى", icon: "💳" },
                        { value: "mobile", label: "محفظة رقمية", icon: "📱" },
                      ].map((method) => (
                        <label
                          key={method.value}
                          className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            form.paymentMethod === method.value
                              ? "border-[#40635f] bg-[#40635f]/5"
                              : "border-gray-200 hover:border-[#40635f]/30"
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={method.value}
                            checked={form.paymentMethod === method.value}
                            onChange={() => update("paymentMethod", method.value)}
                            className="accent-[#40635f]"
                          />
                          <span className="text-lg">{method.icon}</span>
                          <span className="text-gray-700 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>{method.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (validate()) setStep(2);
                  }}
                  className="w-full mt-6 bg-[#40635f] hover:bg-[#355754] text-white py-3.5 rounded-full transition-all duration-300"
                  style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
                >
                  مراجعة الطلب
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#f0ede8]">
                <h2 className="text-[#40635f] mb-6" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}>
                  مراجعة الطلب
                </h2>

                {/* Order Items */}
                <div className="space-y-4 mb-6">
                  {items.map((item) => {
                    const price = item.selectedSize ? item.selectedSize.price : item.product.price;
                    return (
                      <div key={`${item.product.id}-${item.selectedSize?.label}`} className="flex gap-4 items-center py-3 border-b border-[#f0ede8] last:border-0">
                        <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded-xl object-cover" />
                        <div className="flex-1">
                          <p className="text-gray-800 text-sm" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 500 }}>{item.product.name}</p>
                          {item.selectedSize && (
                            <span className="text-xs text-[#40635f]" style={{ fontFamily: "Tajawal, sans-serif" }}>{item.selectedSize.label}</span>
                          )}
                          <p className="text-gray-500 text-xs mt-1" style={{ fontFamily: "Tajawal, sans-serif" }}>الكمية: {item.quantity}</p>
                        </div>
                        <p className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>{price * item.quantity} ر.س</p>
                      </div>
                    );
                  })}
                </div>

                {/* Delivery Info */}
                <div className="bg-[#fdf8f4] rounded-xl p-4 mb-6">
                  <h3 className="text-[#40635f] mb-3 text-sm" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>بيانات التوصيل</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p style={{ fontFamily: "Tajawal, sans-serif" }}><strong>الاسم:</strong> {form.name}</p>
                    <p style={{ fontFamily: "Tajawal, sans-serif" }}><strong>الهاتف:</strong> {form.phone}</p>
                    <p style={{ fontFamily: "Tajawal, sans-serif" }}><strong>المدينة:</strong> {form.city}</p>
                    <p style={{ fontFamily: "Tajawal, sans-serif" }}><strong>العنوان:</strong> {form.address}</p>
                  </div>
                  <button
                    onClick={() => setStep(1)}
                    className="mt-3 text-[#40635f] text-sm hover:text-[#f8bd8e] transition-colors"
                    style={{ fontFamily: "Tajawal, sans-serif" }}
                  >
                    تعديل البيانات
                  </button>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-[#f8bd8e] hover:bg-[#f0a96a] text-white py-4 rounded-full transition-all duration-300 hover:shadow-lg"
                  style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 700, fontSize: "1.05rem" }}
                >
                  ✅ تأكيد الطلب ({total} ج.م)
                </button>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#f0ede8] sticky top-24">
              <h3 className="text-[#40635f] mb-4" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>ملخص الطلب</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <span style={{ fontFamily: "Tajawal, sans-serif" }}>المنتجات</span>
                  <span style={{ fontFamily: "Cairo, sans-serif" }}>{totalPrice} ج.م</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span style={{ fontFamily: "Tajawal, sans-serif" }}>الشحن</span>
                  <span className={shipping === 0 ? "text-green-600" : ""} style={{ fontFamily: "Cairo, sans-serif" }}>
                    {shipping === 0 ? "10%" : `${shipping} ج.م`}
                  </span>
                </div>
                <div className="border-t border-[#f0ede8] pt-3 flex justify-between">
                  <span className="text-gray-800" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>الإجمالي</span>
                  <span className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}>
                    {total} ج.م
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
