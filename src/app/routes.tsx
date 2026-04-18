import { createBrowserRouter, Outlet } from "react-router";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { Services } from "./pages/Services";
import { Booking } from "./pages/Booking";
import { Reviews } from "./pages/Reviews";
import { ProductDetails } from "./pages/ProductDetails";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";

function Root() {
  return (
    <div dir="rtl" className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <div dir="rtl" className="min-h-screen flex items-center justify-center bg-white" style={{ fontFamily: "Tajawal, sans-serif" }}>
      <div className="text-center">
        <div className="text-8xl mb-4">🌸</div>
        <h1 className="text-[#40635f] mb-3" style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "3rem" }}>404</h1>
        <p className="text-gray-500 mb-6">الصفحة التي تبحثين عنها غير موجودة</p>
        <a href="/" className="bg-[#40635f] text-white px-8 py-3 rounded-full">العودة للرئيسية</a>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "shop", Component: Shop },
      { path: "services", Component: Services },
      { path: "booking", Component: Booking },
      { path: "reviews", Component: Reviews },
      { path: "product/:id", Component: ProductDetails },
      { path: "cart", Component: Cart },
      { path: "checkout", Component: Checkout },
      { path: "*", Component: NotFound },
    ],
  },
]);
