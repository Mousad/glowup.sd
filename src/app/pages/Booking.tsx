import { useState } from "react";
import { Calendar, Clock, User, Phone, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";

const services = [
  { id: 1, name: "تصفيف وتسريح الشعر", price: 120, duration: "60 دقيقة" },
  { id: 2, name: "علاجات الشعر المتقدمة", price: 200, duration: "90 دقيقة" },
  { id: 3, name: "علاجات الجسم الطبيعية", price: 180, duration: "75 دقيقة" },
  { id: 4, name: "العناية بالأظافر", price: 90, duration: "45 دقيقة" },
  { id: 5, name: "جلسات البشرة والوجه", price: 150, duration: "60 دقيقة" },
  { id: 6, name: "الحمام المغربي الفاخر", price: 250, duration: "120 دقيقة" },
];

const timeSlots = [
  "9:00 ص", "10:00 ص", "11:00 ص", "12:00 م",
  "1:00 م", "2:00 م", "3:00 م", "4:00 م",
  "5:00 م", "6:00 م", "7:00 م", "8:00 م",
];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const monthNames = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
];

const dayNames = ["أح", "إث", "ثل", "أر", "خم", "جم", "سب"];

export function Booking() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [step, setStep] = useState(1);
  const [booked, setBooked] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const service = services.find((s) => s.id === selectedService);

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear((y) => y - 1); }
    else setCurrentMonth((m) => m - 1);
    setSelectedDate(null);
  };

  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear((y) => y + 1); }
    else setCurrentMonth((m) => m + 1);
    setSelectedDate(null);
  };

  const isDisabled = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    return d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "الاسم مطلوب";
    if (!form.phone.trim()) errs.phone = "الهاتف مطلوب";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleBook = () => {
    if (validate()) setBooked(true);
  };

  if (booked) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#fdf8f4] flex items-center justify-center px-4" style={{ fontFamily: "Tajawal, sans-serif" }}>
        <div className="text-center max-w-md">
          <div className="w-28 h-28 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={56} className="text-green-500" />
          </div>
          <h1 className="text-[#40635f] mb-4" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "2rem" }}>
            تم الحجز بنجاح! 
          </h1>
          <p className="text-gray-600 mb-6 leading-relaxed">
            موعدكِ مع {service?.name} في {selectedDate} {monthNames[currentMonth]} {currentYear} الساعة {selectedTime} تم تأكيده.
          </p>
          <div className="bg-white rounded-2xl p-5 border border-[#f0ede8] mb-6 text-right">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">الخدمة</span>
              <span className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>{service?.name}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">التاريخ</span>
              <span className="text-gray-700">{selectedDate} {monthNames[currentMonth]} {currentYear}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">الوقت</span>
              <span className="text-gray-700">{selectedTime}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">السعر</span>
              <span className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>{service?.price} ج.م</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-6">سنتواصل معكِ على {form.phone} لتأكيد الموعد</p>
          <button
            onClick={() => { setBooked(false); setStep(1); setSelectedDate(null); setSelectedTime(null); setSelectedService(null); setForm({ name: "", phone: "", notes: "" }); }}
            className="bg-[#40635f] text-white px-8 py-3.5 rounded-full"
            style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
          >
            حجز موعد جديد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" style={{ fontFamily: "Tajawal, sans-serif" }} className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#40635f] py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-[#f8bd8e]" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-block bg-[#f8bd8e]/20 border border-[#f8bd8e]/40 text-[#f8bd8e] px-4 py-1.5 rounded-full text-sm mb-4">
             احجزي موعدكِ
          </div>
          <h1 className="text-white mb-3" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            حجز الموعد
          </h1>
          <p className="text-white/70">اختاري الخدمة والموعد المناسب لكِ</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {[
            { n: 1, label: "الخدمة" },
            { n: 2, label: "الموعد" },
            { n: 3, label: "البيانات" },
          ].map(({ n, label }, i) => (
            <div key={n} className="flex items-center gap-3">
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all ${
                  step >= n
                    ? "bg-[#40635f] text-white"
                    : "bg-[#f0ede8] text-gray-500"
                }`}
              >
                <span style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>{n}</span>
                <span style={{ fontFamily: "Tajawal, sans-serif" }}>{label}</span>
              </div>
              {i < 2 && <div className={`w-8 h-0.5 ${step > n ? "bg-[#40635f]" : "bg-[#f0ede8]"}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div>
            <h2 className="text-[#40635f] mb-6 text-center" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.4rem" }}>
              اختاري الخدمة
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((svc) => (
                <button
                  key={svc.id}
                  onClick={() => setSelectedService(svc.id)}
                  className={`p-5 rounded-2xl border-2 text-right transition-all duration-200 ${
                    selectedService === svc.id
                      ? "border-[#40635f] bg-[#40635f]/5"
                      : "border-[#f0ede8] hover:border-[#40635f]/30 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        selectedService === svc.id ? "bg-[#40635f]" : "bg-[#f0ede8]"
                      }`}
                    >
                      <Calendar size={18} className={selectedService === svc.id ? "text-white" : "text-[#40635f]"} />
                    </div>
                    <div>
                      <h3 className={`mb-1 text-sm ${selectedService === svc.id ? "text-[#40635f]" : "text-gray-800"}`}
                        style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>
                        {svc.name}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>
                          {svc.price} ج.م
                        </span>
                        <span className="text-gray-400 text-xs flex items-center gap-1">
                          <Clock size={11} /> {svc.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="text-center mt-8">
              <button
                onClick={() => selectedService && setStep(2)}
                disabled={!selectedService}
                className="bg-[#40635f] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#355754] text-white px-10 py-3.5 rounded-full transition-all"
                style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
              >
                التالي: اختاري الموعد
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {step === 2 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Calendar */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#f0ede8]">
              <div className="flex items-center justify-between mb-5">
                <button onClick={prevMonth} className="w-9 h-9 rounded-full border border-[#f0ede8] flex items-center justify-center hover:bg-[#40635f] hover:text-white transition-colors">
                  <ChevronRight size={18} />
                </button>
                <h3 style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, color: "#40635f" }}>
                  {monthNames[currentMonth]} {currentYear}
                </h3>
                <button onClick={nextMonth} className="w-9 h-9 rounded-full border border-[#f0ede8] flex items-center justify-center hover:bg-[#40635f] hover:text-white transition-colors">
                  <ChevronLeft size={18} />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map((d) => (
                  <div key={d} className="text-center text-xs text-gray-400 py-1" style={{ fontFamily: "Tajawal, sans-serif" }}>
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                  const disabled = isDisabled(day);
                  return (
                    <button
                      key={day}
                      onClick={() => !disabled && setSelectedDate(day)}
                      disabled={disabled}
                      className={`h-10 w-full rounded-xl text-sm transition-all ${
                        selectedDate === day
                          ? "bg-[#40635f] text-white"
                          : disabled
                          ? "text-gray-300 cursor-not-allowed"
                          : "hover:bg-[#f8bd8e]/20 text-gray-700"
                      }`}
                      style={{ fontFamily: "Cairo, sans-serif" }}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slots */}
            <div>
              <h3 className="text-[#40635f] mb-4" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>
                اختاري الوقت
              </h3>
              {selectedDate ? (
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 rounded-xl text-sm border-2 transition-all ${
                        selectedTime === time
                          ? "border-[#40635f] bg-[#40635f] text-white"
                          : "border-[#f0ede8] text-gray-600 hover:border-[#40635f]/40"
                      }`}
                      style={{ fontFamily: "Tajawal, sans-serif" }}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="bg-[#fdf8f4] rounded-2xl p-8 text-center border border-[#f0ede8]">
                  <Calendar size={36} className="text-[#40635f]/30 mx-auto mb-3" />
                  <p className="text-gray-400 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                    اختاري يوماً أولاً لعرض المواعيد المتاحة
                  </p>
                </div>
              )}

              {/* Summary */}
              {selectedDate && selectedTime && (
                <div className="mt-5 bg-[#40635f]/5 rounded-2xl p-4 border border-[#40635f]/10">
                  <p className="text-[#40635f] text-sm" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>
                    موعدكِ المختار:
                  </p>
                  <p className="text-gray-700 mt-1" style={{ fontFamily: "Tajawal, sans-serif" }}>
                    {selectedDate} {monthNames[currentMonth]} {currentYear} · {selectedTime}
                  </p>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 border border-[#40635f] text-[#40635f] py-3 rounded-full hover:bg-[#40635f]/5 transition-colors"
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                >
                  رجوع
                </button>
                <button
                  onClick={() => selectedDate && selectedTime && setStep(3)}
                  disabled={!selectedDate || !selectedTime}
                  className="flex-1 bg-[#40635f] disabled:opacity-40 text-white py-3 rounded-full hover:bg-[#355754] transition-all"
                  style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 600 }}
                >
                  التالي
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Personal Info */}
        {step === 3 && (
          <div className="max-w-lg mx-auto">
            <h2 className="text-[#40635f] mb-6 text-center" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "1.4rem" }}>
              بياناتكِ الشخصية
            </h2>

            {/* Booking Summary */}
            <div className="bg-[#fdf8f4] rounded-2xl p-4 mb-6 border border-[#f0ede8]">
              <h3 className="text-[#40635f] mb-3 text-sm" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>ملخص الحجز</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500" style={{ fontFamily: "Tajawal, sans-serif" }}>الخدمة</span>
                  <span className="text-gray-700" style={{ fontFamily: "Tajawal, sans-serif" }}>{service?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500" style={{ fontFamily: "Tajawal, sans-serif" }}>التاريخ</span>
                  <span className="text-gray-700" style={{ fontFamily: "Tajawal, sans-serif" }}>{selectedDate} {monthNames[currentMonth]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500" style={{ fontFamily: "Tajawal, sans-serif" }}>الوقت</span>
                  <span className="text-gray-700" style={{ fontFamily: "Tajawal, sans-serif" }}>{selectedTime}</span>
                </div>
                <div className="flex justify-between border-t border-[#f0ede8] pt-2 mt-2">
                  <span className="text-gray-600" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 600 }}>السعر</span>
                  <span className="text-[#40635f]" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700 }}>{service?.price} ج.م</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#f0ede8] space-y-5">
              <div>
                <label className="block text-gray-700 mb-2 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                  <User size={14} className="inline ml-1" /> الاسم الكامل *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => { setForm((f) => ({ ...f, name: e.target.value })); setErrors((e) => ({ ...e, name: "" })); }}
                  placeholder="أدخلي اسمكِ"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${errors.name ? "border-red-400" : "border-[#e5e7eb] focus:border-[#40635f]"}`}
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-gray-700 mb-2 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                  <Phone size={14} className="inline ml-1" /> رقم الهاتف *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => { setForm((f) => ({ ...f, phone: e.target.value })); setErrors((e) => ({ ...e, phone: "" })); }}
                  placeholder="+249 9XX XXX XXX"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${errors.phone ? "border-red-400" : "border-[#e5e7eb] focus:border-[#40635f]"}`}
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                  dir="ltr"
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-gray-700 mb-2 text-sm" style={{ fontFamily: "Tajawal, sans-serif" }}>
                  ملاحظات (اختياري)
                </label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="أي متطلبات خاصة أو ملاحظات..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-[#e5e7eb] text-sm focus:outline-none focus:border-[#40635f] transition-colors resize-none"
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setStep(2)}
                className="flex-1 border border-[#40635f] text-[#40635f] py-3.5 rounded-full hover:bg-[#40635f]/5 transition-colors"
                style={{ fontFamily: "Tajawal, sans-serif" }}
              >
                رجوع
              </button>
              <button
                onClick={handleBook}
                className="flex-1 bg-[#f8bd8e] hover:bg-[#f0a96a] text-white py-3.5 rounded-full transition-all hover:shadow-lg"
                style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 700 }}
              >
                 تأكيد الحجز
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
