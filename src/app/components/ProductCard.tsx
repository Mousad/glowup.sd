import { useState } from "react";
import { Link } from "react-router";
import { ShoppingBag, Star, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const defaultSize = product.sizes?.[0];
    addToCart(product, defaultSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#f0ede8]">
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-3 right-3 z-10 bg-[#40635f] text-white text-xs px-2 py-1 rounded-full" style={{ fontFamily: "Tajawal, sans-serif" }}>
          {product.badge}
        </div>
      )}

      {/* Wishlist */}
      <button
        onClick={() => setLiked(!liked)}
        className="absolute top-3 left-3 z-10 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Heart
          size={16}
          className={liked ? "fill-red-400 text-red-400" : "text-gray-400"}
        />
      </button>

      {/* Image */}
      <Link to={`/product/${product.id}`} className="block overflow-hidden aspect-[3/3.5]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </Link>

      {/* Info */}
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3
            className="text-gray-800 mb-1 hover:text-[#40635f] transition-colors line-clamp-1"
            style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 500, fontSize: "0.9rem" }}
          >
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={12}
                className={star <= Math.round(product.rating) ? "fill-[#f8bd8e] text-[#f8bd8e]" : "text-gray-200"}
              />
            ))}
          </div>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            {product.sizes ? (
              <div>
                <span className="text-[#40635f]" style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 700, fontSize: "1rem" }}>
                  {product.sizes[0].price} 
                </span>
               
              </div>
            ) : (
              <span className="text-[#40635f]" style={{ fontFamily: "Tajawal, sans-serif", fontWeight: 700, fontSize: "1rem" }}>
                {product.price} ج.م
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs transition-all duration-300 ${
              added
                ? "bg-green-500 text-white"
                : "bg-[#40635f] hover:bg-[#f8bd8e] text-white"
            }`}
            style={{ fontFamily: "Tajawal, sans-serif" }}
          >
            <ShoppingBag size={13} />
            {added ? "تمت!" : " "}
          </button>
        </div>
      </div>
    </div>
  );
}
