import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  if (!product) return null;

  // const displayPrice = Math.round(product.price * 10);
  const displayPrice = product.price;

  return (
    <div className="border border-gray-200 rounded-2xl bg-white p-3 hover:shadow-xl transition">
      {/* ✅ ONLY IMAGE + TEXT OPEN SINGLE PAGE */}
      <div
        className="cursor-pointer"
        onClick={() => navigate(`/products/${product.id}`)}
      >
        <div className="bg-gray-100 rounded-xl overflow-hidden">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-48 object-contain"
          />
        </div>

        <h2 className="mt-3 text-sm font-semibold text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        {product.brand && (
          <p className="text-xs text-gray-500 mt-1">{product.brand}</p>
        )}
      </div>

      {/* PRICE */}
      <div className="mt-2 flex items-center justify-between">
        <span className="text-lg font-bold">₹{displayPrice}</span>
        <span className="text-xs text-green-600">
          {Math.round(product.discountPercentage)}% off
        </span>
      </div>

      {/* ✅ ADD TO CART (NO REDIRECT) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation(); // 🔥 MOST IMPORTANT LINE
          // addToCart(product);
          addToCart({
            ...product,
            price: displayPrice,
          });
        }}
        className="mt-3 w-full flex items-center justify-center gap-2
                   bg-red-500 hover:bg-red-600
                   text-white text-sm font-semibold
                   py-2 rounded-lg"
      >
        <ShoppingCart size={16} />
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
