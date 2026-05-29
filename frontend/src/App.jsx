import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./pages/home";
import About from "./pages/about";
import Products from "./pages/products";
import Contact from "./pages/contact";
import Cart from "./pages/cart";
import axios from "axios";
import Footer from "./component/Footer";
import OurStory from "./pages/our-story";
import SingleProduct from "./pages/singleProduct";
import { CartProvider } from "./context/CartContext";
import Toast from "./component/Toast";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import CategoryProduct from "./pages/CategoryProduct";
import ProtectedRoute from "./component/ProtectedRoute";
import { SignIn } from "@clerk/clerk-react";

/* 🔹 SCROLL TO TOP COMPONENT */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  const [location, setLocation] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(false);

  const [toast, setToast] = useState("");
  const [showToast, setShowToast] = useState(false);

  const showMessage = (msg) => {
    setToast(msg);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 2000);
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          const response = await axios.get(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
          );

          setLocation(response.data.address);
          setOpenDropdown(false);
        } catch (error) {
          console.log("Location error:", error);
        }
      },
      () => {
        alert("Please allow location permission");
      },
    );
  };

  return (
    <CartProvider>
      <BrowserRouter>
        {/* 🔹 THIS FIXES SCROLL ISSUE */}

        <ScrollToTop />

        <Navbar
          location={location}
          getLocation={getLocation}
          openDropdown={openDropdown}
          setOpenDropdown={setOpenDropdown}
        />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/sign-in"
            element={
              <div
                style={{
                  minHeight: "100vh",

                  display: "flex",

                  justifyContent: "center",

                  alignItems: "center",

                  background: "#f3f4f6",
                }}
              >
                <SignIn />
              </div>
            }
          />
          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <About />
              </ProtectedRoute>
            }
          />

          <Route
            path="/products"
            element={
              <ProtectedRoute>
                <Products />
              </ProtectedRoute>
            }
          />

          <Route
            path="/category/:category"
            element={
              <ProtectedRoute>
                <CategoryProduct />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/order/:id/:productId"
            element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/products/:id"
            element={
              <ProtectedRoute>
                <SingleProduct />
              </ProtectedRoute>
            }
          />

          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <Contact />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/our-story"
            element={
              <ProtectedRoute>
                <OurStory />
              </ProtectedRoute>
            }
          />
        </Routes>

        {window.location.pathname === "/" ? (
          <Footer />
        ) : (
          !!localStorage.getItem("clerk-db-jwt") && <Footer />
        )}
        <Toast message={toast} show={showToast} />
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;
