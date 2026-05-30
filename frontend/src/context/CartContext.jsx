// import { createContext, useContext, useState } from "react";
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // const [cart, setCart] = useState([]);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  const [toast, setToast] = useState("");
  const [showToast, setShowToast] = useState(false);

  const showMessage = (msg) => {
    setToast(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  // ✅ ADD TO CART
  const addToCart = (product) => {
    setCart((prevCart) => {
      const exist = prevCart.find(
        (item) => String(item.id) === String(product.id),
      );

      if (exist) {
        return prevCart.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, qty: item.qty + 1 }
            : item,
        );
      }

      return [...prevCart, { ...product, qty: 1 }];
    });

    showMessage("✅ Product added to cart");
  };

  // ➕ INCREASE QTY
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        String(item.id) === String(id) ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  };

  // ➖ DECREASE QTY
  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          String(item.id) === String(id)
            ? { ...item, qty: item.qty - 1 }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  // ❌ REMOVE
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => String(item.id) !== String(id)));
    showMessage("❌ Product removed");
  };

  // ✅ CHECK IF PRODUCT EXISTS
  const isInCart = (id) => {
    return cart.some((item) => String(item.id) === String(id));
  };

  // 🔢 CART COUNT
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        isInCart,
        cartCount,
        showMessage,
      }}
    >
      {children}

      {/* 🔔 GLOBAL TOAST */}
      {showToast && (
        <div
          style={{
            position: "fixed",
            top: "90px",
            right: "20px",
            background: "#16a34a",
            color: "#fff",
            padding: "12px 22px",
            borderRadius: "10px",
            fontWeight: "600",
            zIndex: 99999,
            boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
          }}
        >
          {toast}
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
