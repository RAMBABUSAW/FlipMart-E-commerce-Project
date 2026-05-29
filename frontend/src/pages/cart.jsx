// import React, { useState } from "react";
// import { useCart } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";
// import { MdDelete } from "react-icons/md";
// import emptyCart from "../assets/cartt.webp";
// import Lottie from "lottie-react";

// import successAnimation from "../assets/successAnimation.json";

// // !  react-toastify

// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const inputStyle = {
//   width: "100%",
//   padding: "14px",
//   borderRadius: "8px",
//   border: "1px solid #d1d5db",
//   outline: "none",
//   fontSize: "15px",
// };

// const Cart = () => {
//   const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();

//   const navigate = useNavigate();

//   // ADDRESS STATE
//   const [address, setAddress] = useState({
//     fullName: "",
//     phone: "",
//     state: "",
//     pincode: "",
//     country: "",
//     city: "",
//     fullAddress: "",
//   });

//   const [addressSaved, setAddressSaved] = useState(false);
//   const [savedAddresses, setSavedAddresses] = useState([]);
//   const [editingIndex, setEditingIndex] = useState(null);
//   const [showPaymentPopup, setShowPaymentPopup] = useState(false);

//   const [paymentMethod, setPaymentMethod] = useState("");
//   const [showSuccess, setShowSuccess] = useState(false);

//   const handleChange = (e) => {
//     setAddress({
//       ...address,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSaveAddress = () => {
//     if (
//       !address.fullName ||
//       !address.phone ||
//       !address.state ||
//       !address.pincode ||
//       !address.country ||
//       !address.city ||
//       !address.fullAddress
//     ) {
//       toast.error("Please fill all address fields");
//       return;
//     }

//     if (editingIndex !== null) {
//       const updatedAddresses = [...savedAddresses];

//       updatedAddresses[editingIndex] = address;

//       setSavedAddresses(updatedAddresses);

//       setEditingIndex(null);

//       toast.success("Address Updated Successfully");
//     } else {
//       setSavedAddresses([...savedAddresses, address]);

//       toast.success("Address Saved Successfully");
//     }

//     setAddressSaved(true);

//     setAddress({
//       fullName: "",
//       phone: "",
//       state: "",
//       pincode: "",
//       country: "",
//       city: "",
//       fullAddress: "",
//     });
//   };

//   const handleEditAddress = (index) => {
//     setAddress(savedAddresses[index]);

//     setEditingIndex(index);
//   };

//   const handleAddMoreAddress = () => {
//     setEditingIndex(null);

//     setAddress({
//       fullName: "",
//       phone: "",
//       state: "",
//       pincode: "",
//       country: "",
//       city: "",
//       fullAddress: "",
//     });
//   };

//   const handleCheckout = () => {
//     if (!addressSaved) {
//       toast.error("Please save your address first");

//       return;
//     }

//     setShowPaymentPopup(true);
//   };

//   const handlePayment = () => {
//     if (!paymentMethod) {
//       toast.error("Please Select Payment Method");

//       return;
//     }

//     setShowSuccess(true);

//     const newOrder = {
//       id: Date.now(),

//       products: cart.map((item, index) => ({
//         id: item.id || `${Date.now()}-${index}`,

//         name: item.title,

//         image: item.thumbnail,

//         price: item.price,

//         quantity: item.qty,
//       })),

//       totalPrice: Math.max(grandTotal, 0).toFixed(2),

//       paymentStatus: paymentMethod,

//       orderStatus: "Ordered",

//       orderDate: new Date().toLocaleDateString(),

//       orderTime: new Date().toLocaleTimeString(),

//       address: `${address.fullAddress},
//     ${address.city},
//     ${address.state},
//     ${address.country}
//     - ${address.pincode}`,
//     };

//     const oldOrders = JSON.parse(localStorage.getItem("orders")) || [];

//     oldOrders.push(newOrder);

//     localStorage.setItem("orders", JSON.stringify(oldOrders));

//     localStorage.removeItem("cart");

//     setTimeout(() => {
//       navigate("/orders");

//       window.location.reload();
//     }, 3000);
//   };

//   const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

//   const totalPrice = cart.reduce(
//     (total, item) => total + item.price * item.qty,
//     0,
//   );
//   const deliveryCharge = totalPrice >= 99 ? 0 : 30;

//   const discount =
//     totalPrice >= 500
//       ? 80
//       : totalPrice >= 300
//         ? 50
//         : totalPrice >= 150
//           ? 20
//           : 0;

//   const grandTotal = totalPrice + deliveryCharge + 5 - discount;

//   // EMPTY CART
//   if (cart.length === 0) {
//     return (
//       <div
//         style={{
//           minHeight: "80vh",
//           display: "flex",
//           flexDirection: "column",
//           justifyContent: "center",
//           alignItems: "center",
//           textAlign: "center",
//           paddingTop: "80px",
//         }}
//       >
//         <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>
//           Oh no! Your cart is empty
//         </h2>

//         <img
//           src={emptyCart}
//           alt="Empty Cart"
//           style={{
//             width: "260px",
//             maxWidth: "90%",
//             height: "auto",
//             objectFit: "contain",
//             marginBottom: "30px",
//           }}
//         />

//         <button
//           onClick={() => navigate("/products")}
//           style={{
//             padding: "12px 30px",
//             background: "#ef4444",
//             color: "#fff",
//             border: "none",
//             borderRadius: "6px",
//             cursor: "pointer",
//             fontSize: "16px",
//           }}
//         >
//           Continue Shopping
//         </button>
//       </div>
//     );
//   }

//   return (
//     <>
//       <ToastContainer
//         position="top-center"
//         autoClose={2000}
//         hideProgressBar={false}
//         newestOnTop
//         closeOnClick
//         pauseOnHover
//         theme="colored"
//       />

//       <div style={{ padding: "120px 60px", background: "#f5f5f5" }}>
//         {/* TITLE */}
//         <h2
//           style={{
//             color: "#000",
//             fontWeight: "700",
//             fontSize: "32px",
//             marginBottom: "30px",
//           }}
//         >
//           My Cart ({totalItems})
//         </h2>

//         {/* PRODUCTS */}
//         {cart.map((item) => (
//           <div
//             key={item.id}
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               background: "#fff",
//               padding: "25px",
//               borderRadius: "16px",
//               marginBottom: "25px",
//               boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
//               flexWrap: "wrap",
//             }}
//           >
//             {/* LEFT */}
//             <div
//               style={{
//                 display: "flex",
//                 gap: "20px",
//                 alignItems: "center",
//                 flexWrap: "wrap",
//               }}
//             >
//               <img
//                 src={item.thumbnail}
//                 alt={item.title}
//                 width="90"
//                 style={{
//                   objectFit: "contain",
//                   borderRadius: "10px",
//                 }}
//               />

//               <div>
//                 <h4
//                   style={{
//                     fontSize: "20px",
//                     fontWeight: "600",
//                     marginBottom: "8px",
//                   }}
//                 >
//                   {item.title}
//                 </h4>

//                 <p
//                   style={{
//                     fontSize: "24px",
//                     fontWeight: "700",
//                     color: "#111827",
//                   }}
//                 >
//                   ₹{(item.price * item.qty).toFixed(2)}
//                 </p>
//               </div>
//             </div>

//             {/* RIGHT */}
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "25px",
//                 flexWrap: "wrap",
//                 marginTop: "10px",
//               }}
//             >
//               {/* QTY */}
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: "18px",
//                   background: "#2563eb",
//                   padding: "12px 24px",
//                   borderRadius: "40px",
//                   color: "#fff",
//                 }}
//               >
//                 <button
//                   onClick={() => decreaseQty(item.id)}
//                   style={{
//                     background: "transparent",
//                     border: "none",
//                     color: "#fff",
//                     fontSize: "24px",
//                     cursor: "pointer",
//                   }}
//                 >
//                   −
//                 </button>

//                 <span
//                   style={{
//                     fontSize: "18px",
//                     fontWeight: "700",
//                   }}
//                 >
//                   {item.qty}
//                 </span>

//                 <button
//                   onClick={() => increaseQty(item.id)}
//                   style={{
//                     background: "transparent",
//                     border: "none",
//                     color: "#fff",
//                     fontSize: "24px",
//                     cursor: "pointer",
//                   }}
//                 >
//                   +
//                 </button>
//               </div>

//               {/* REMOVE */}
//               <button
//                 onClick={() => removeFromCart(item.id)}
//                 style={{
//                   background: "#ef4444",
//                   color: "#fff",
//                   border: "none",
//                   padding: "12px 22px",
//                   borderRadius: "10px",
//                   cursor: "pointer",
//                   display: "flex",
//                   alignItems: "center",
//                   gap: "8px",
//                   fontWeight: "600",
//                 }}
//               >
//                 <MdDelete size={20} />
//                 Remove
//               </button>
//             </div>
//           </div>
//         ))}

//         {/* ================= CHECKOUT SECTION ================= */}

//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "1.2fr 0.8fr",
//             gap: "30px",
//             marginTop: "40px",
//             alignItems: "start",
//           }}
//         >
//           {/* LEFT SIDE */}
//           <div
//             style={{
//               background: "#fff",
//               padding: "30px",
//               borderRadius: "16px",
//               boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
//             }}
//           >
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 marginBottom: "25px",
//                 flexWrap: "wrap",
//                 gap: "15px",
//               }}
//             >
//               <h2
//                 style={{
//                   fontSize: "26px",
//                   fontWeight: "700",
//                 }}
//               >
//                 Delivery Info
//               </h2>

//               <div
//                 style={{
//                   display: "flex",
//                   gap: "12px",
//                   flexWrap: "wrap",
//                 }}
//               >
//                 <button
//                   onClick={handleAddMoreAddress}
//                   style={{
//                     background: "#2563eb",
//                     color: "#fff",
//                     border: "none",
//                     padding: "12px 20px",
//                     borderRadius: "8px",
//                     cursor: "pointer",
//                     fontWeight: "600",
//                   }}
//                 >
//                   + Add More Address
//                 </button>

//                 <button
//                   onClick={() => {
//                     if (savedAddresses.length > 0) {
//                       handleEditAddress(0);
//                     } else {
//                       alert("No saved address found");
//                     }
//                   }}
//                   style={{
//                     background: "#16a34a",
//                     color: "#fff",
//                     border: "none",
//                     padding: "12px 20px",
//                     borderRadius: "8px",
//                     cursor: "pointer",
//                     fontWeight: "600",
//                   }}
//                 >
//                   Edit Address
//                 </button>
//               </div>
//             </div>

//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns: "1fr 1fr",
//                 gap: "15px",
//               }}
//             >
//               <input
//                 type="text"
//                 name="fullName"
//                 placeholder="Full Name"
//                 value={address.fullName}
//                 onChange={handleChange}
//                 style={inputStyle}
//               />

//               <input
//                 type="text"
//                 name="phone"
//                 placeholder="Phone Number"
//                 value={address.phone}
//                 onChange={handleChange}
//                 style={inputStyle}
//               />

//               <input
//                 type="text"
//                 name="state"
//                 placeholder="State"
//                 value={address.state}
//                 onChange={handleChange}
//                 style={inputStyle}
//               />

//               <input
//                 type="text"
//                 name="pincode"
//                 placeholder="Pincode"
//                 value={address.pincode}
//                 onChange={handleChange}
//                 style={inputStyle}
//               />

//               <input
//                 type="text"
//                 name="country"
//                 placeholder="Country"
//                 value={address.country}
//                 onChange={handleChange}
//                 style={inputStyle}
//               />

//               <input
//                 type="text"
//                 name="city"
//                 placeholder="City"
//                 value={address.city}
//                 onChange={handleChange}
//                 style={inputStyle}
//               />
//             </div>

//             <textarea
//               rows="4"
//               name="fullAddress"
//               placeholder="Full Address"
//               value={address.fullAddress}
//               onChange={handleChange}
//               style={{
//                 ...inputStyle,
//                 marginTop: "15px",
//                 resize: "none",
//               }}
//             ></textarea>

//             <button
//               onClick={handleSaveAddress}
//               style={{
//                 marginTop: "20px",
//                 background: "#2563eb",
//                 color: "#fff",
//                 border: "none",
//                 padding: "14px 30px",
//                 borderRadius: "8px",
//                 cursor: "pointer",
//                 fontWeight: "600",
//               }}
//             >
//               Save Address
//             </button>
//           </div>

//           {/* RIGHT SIDE */}
//           <div
//             style={{
//               background: "#fff",
//               padding: "30px",
//               borderRadius: "16px",
//               boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
//               position: "sticky",
//               top: "120px",
//             }}
//           >
//             <h2
//               style={{
//                 fontSize: "26px",
//                 fontWeight: "700",
//                 marginBottom: "25px",
//               }}
//             >
//               Bill Details
//             </h2>

//             {/* ITEMS TOTAL */}
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 marginBottom: "15px",
//               }}
//             >
//               <span>Items Total</span>
//               <span>₹{totalPrice.toFixed(2)}</span>
//             </div>

//             {/* DELIVERY */}
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 marginBottom: "15px",
//               }}
//             >
//               <span>Delivery Charge</span>

//               <span
//                 style={{
//                   color: deliveryCharge === 0 ? "green" : "#111",
//                   fontWeight: "600",
//                 }}
//               >
//                 {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
//               </span>
//             </div>

//             {/* HANDLING */}
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 marginBottom: "15px",
//               }}
//             >
//               <span>Handling Charge</span>
//               <span>₹5</span>
//             </div>

//             {/* DISCOUNT */}
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 marginBottom: "15px",
//                 color: "green",
//                 fontWeight: "600",
//               }}
//             >
//               <span>Discount</span>
//               <span>- ₹{discount}</span>
//             </div>

//             <hr style={{ margin: "20px 0" }} />

//             {/* TOTAL */}
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 fontSize: "22px",
//                 fontWeight: "700",
//               }}
//             >
//               <span>Total Price</span>

//               <span>₹{Math.max(grandTotal, 0).toFixed(2)}</span>
//             </div>

//             {/* FREE DELIVERY MESSAGE */}
//             {totalPrice < 99 && (
//               <div
//                 style={{
//                   background: "#fff7ed",
//                   color: "#ea580c",
//                   padding: "14px",
//                   borderRadius: "10px",
//                   marginTop: "20px",
//                   fontWeight: "600",
//                   fontSize: "14px",
//                 }}
//               >
//                 Add ₹{(99 - totalPrice).toFixed(2)} more for FREE Delivery 🚚
//               </div>
//             )}

//             {totalPrice >= 99 && (
//               <div
//                 style={{
//                   background: "#f0fdf4",
//                   color: "#166534",
//                   padding: "14px",
//                   borderRadius: "10px",
//                   marginTop: "20px",
//                   fontWeight: "600",
//                   fontSize: "14px",
//                 }}
//               >
//                 🎉 Congratulations! You unlocked FREE Delivery
//               </div>
//             )}

//             {/* DELIVERY TIME */}
//             <div
//               style={{
//                 marginTop: "15px",
//                 background: "#ecfeff",
//                 padding: "14px",
//                 borderRadius: "10px",
//                 color: "#0f766e",
//                 fontWeight: "600",
//                 fontSize: "14px",
//               }}
//             >
//               🚚 Estimated Delivery: 6 to 10 Min
//             </div>

//             {/* SECURE */}
//             <div
//               style={{
//                 marginTop: "15px",
//                 background: "#f0fdf4",
//                 padding: "14px",
//                 borderRadius: "10px",
//                 color: "#166534",
//                 fontWeight: "600",
//                 fontSize: "14px",
//               }}
//             >
//               🔒 100% Secure Payment
//             </div>

//             {/* PROMO */}
//             <div style={{ marginTop: "25px" }}>
//               <input
//                 type="text"
//                 placeholder="Apply Promo Code"
//                 style={inputStyle}
//               />
//             </div>

//             {/* CHECKOUT BUTTON */}
//             <button
//               onClick={handleCheckout}
//               style={{
//                 marginTop: "20px",
//                 width: "100%",
//                 background: "#fb641b",
//                 color: "#fff",
//                 border: "none",
//                 padding: "15px",
//                 borderRadius: "8px",
//                 cursor: "pointer",
//                 fontSize: "17px",
//                 fontWeight: "700",
//               }}
//             >
//               Proceed to Checkout
//             </button>
//           </div>
//         </div>
//       </div>
//       {showPaymentPopup && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100vh",
//             background: "rgba(0,0,0,0.5)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             zIndex: 9999,
//           }}
//         >
//           <div
//             style={{
//               width: "400px",
//               background: "#fff",
//               padding: "30px",
//               borderRadius: "16px",
//             }}
//           >
//             <h2
//               style={{
//                 marginBottom: "20px",
//                 fontSize: "28px",
//                 fontWeight: "700",
//               }}
//             >
//               Select Payment Method
//             </h2>

//             <div style={{ marginBottom: "15px" }}>
//               <input
//                 type="radio"
//                 name="payment"
//                 value="UPI"
//                 onChange={(e) => setPaymentMethod(e.target.value)}
//               />

//               <span style={{ marginLeft: "10px" }}>UPI Payment</span>
//             </div>

//             <div style={{ marginBottom: "15px" }}>
//               <input
//                 type="radio"
//                 name="payment"
//                 value="Card"
//                 onChange={(e) => setPaymentMethod(e.target.value)}
//               />

//               <span style={{ marginLeft: "10px" }}>Debit / Credit Card</span>
//             </div>

//             <div style={{ marginBottom: "20px" }}>
//               <input
//                 type="radio"
//                 name="payment"
//                 value="Cash On Delivery"
//                 onChange={(e) => setPaymentMethod(e.target.value)}
//               />

//               <span style={{ marginLeft: "10px" }}>Cash On Delivery</span>
//             </div>

//             <button
//               onClick={handlePayment}
//               style={{
//                 width: "100%",
//                 background: "#16a34a",
//                 color: "#fff",
//                 border: "none",
//                 padding: "14px",
//                 borderRadius: "10px",
//                 cursor: "pointer",
//                 fontSize: "16px",
//                 fontWeight: "700",
//               }}
//             >
//               Pay Now
//             </button>

//             <button
//               onClick={() => setShowPaymentPopup(false)}
//               style={{
//                 width: "100%",
//                 marginTop: "10px",
//                 background: "#ef4444",
//                 color: "#fff",
//                 border: "none",
//                 padding: "14px",
//                 borderRadius: "10px",
//                 cursor: "pointer",
//                 fontSize: "16px",
//                 fontWeight: "700",
//               }}
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}
//       {showSuccess && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100vh",
//             background: "rgba(0,0,0,0.15)",

//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",

//             zIndex: "99999",
//           }}
//         >
//           <div
//             style={{
//               width: "360px",
//               background: "#fff",
//               borderRadius: "20px",
//               padding: "30px",
//               textAlign: "center",
//             }}
//           >
//             <Lottie
//               animationData={successAnimation}
//               loop={false}
//               style={{
//                 width: "140px",
//                 margin: "0 auto",
//                 background: "transparent",
//               }}
//             />

//             <h1
//               style={{
//                 color: "#16a34a",
//                 fontSize: "32px",
//                 fontWeight: "700",
//               }}
//             >
//               Order Successful
//             </h1>

//             <p
//               style={{
//                 marginTop: "10px",
//                 color: "#555",
//               }}
//             >
//               Your payment was completed successfully
//             </p>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Cart;

import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import emptyCart from "../assets/cartt.webp";
import Lottie from "lottie-react";

import successAnimation from "../assets/successAnimation.json";

// !  react-toastify

import { ToastContainer, toast } from "react-toastify";
import { useUser } from "@clerk/clerk-react";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";

const inputStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  outline: "none",
  fontSize: "15px",
};

const Cart = () => {
  const { user } = useUser();
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();

  const navigate = useNavigate();

  // ADDRESS STATE
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    state: "",
    pincode: "",
    country: "",
    city: "",
    fullAddress: "",
  });

  const [addressSaved, setAddressSaved] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [showPaymentPopup, setShowPaymentPopup] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const handleSaveAddress = () => {
    if (
      !address.fullName ||
      !address.phone ||
      !address.state ||
      !address.pincode ||
      !address.country ||
      !address.city ||
      !address.fullAddress
    ) {
      toast.error("Please fill all address fields");
      return;
    }

    if (editingIndex !== null) {
      const updatedAddresses = [...savedAddresses];

      updatedAddresses[editingIndex] = address;

      setSavedAddresses(updatedAddresses);

      setEditingIndex(null);

      toast.success("Address Updated Successfully");
    } else {
      setSavedAddresses([...savedAddresses, address]);

      toast.success("Address Saved Successfully");
    }

    setAddressSaved(true);

    setAddress({
      fullName: "",
      phone: "",
      state: "",
      pincode: "",
      country: "",
      city: "",
      fullAddress: "",
    });
  };

  const handleEditAddress = (index) => {
    setAddress(savedAddresses[index]);

    setEditingIndex(index);
  };

  const handleAddMoreAddress = () => {
    setEditingIndex(null);

    setAddress({
      fullName: "",
      phone: "",
      state: "",
      pincode: "",
      country: "",
      city: "",
      fullAddress: "",
    });
  };

  const handleCheckout = () => {
    if (!addressSaved) {
      toast.error("Please save your address first");

      return;
    }

    setShowPaymentPopup(true);
  };

  const handlePayment = async () => {
    if (!paymentMethod) {
      toast.error("Please Select Payment Method");

      return;
    }

    setShowSuccess(true);
    try {
      for (const item of cart) {
        await axios.post("http://localhost:5000/orders", {
          userId: user.id,

          productId: item.id,

          title: item.title,

          image: item.thumbnail,

          price: item.price * item.qty,

          quantity: item.qty,
        });
      }

      console.log("Orders Saved 😎🔥");
    } catch (error) {
      console.log(error);
    }

    const newOrder = {
      id: Date.now(),

      products: cart.map((item, index) => ({
        id: item.id || `${Date.now()}-${index}`,

        name: item.title,

        image: item.thumbnail,

        price: item.price,

        quantity: item.qty,
      })),

      totalPrice: Math.max(grandTotal, 0).toFixed(2),

      paymentStatus: paymentMethod,

      orderStatus: "Ordered",

      orderDate: new Date().toLocaleDateString(),

      orderTime: new Date().toLocaleTimeString(),

      address: `${address.fullAddress},
    ${address.city},
    ${address.state},
    ${address.country}
    - ${address.pincode}`,
    };

    const oldOrders = JSON.parse(localStorage.getItem("orders")) || [];

    oldOrders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(oldOrders));

    localStorage.removeItem("cart");
    console.log("MongoDB Save Success 😎🔥");

    // setTimeout(() => {
    //   navigate("/orders");

    //   window.location.reload();
    // }, 3000);
    setTimeout(() => {
      navigate("/orders");
    }, 3000);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0,
  );
  const deliveryCharge = totalPrice >= 99 ? 0 : 30;

  const discount =
    totalPrice >= 500
      ? 80
      : totalPrice >= 300
        ? 50
        : totalPrice >= 150
          ? 20
          : 0;

  const grandTotal = totalPrice + deliveryCharge + 5 - discount;

  // EMPTY CART
  if (cart.length === 0) {
    return (
      <div
        style={{
          minHeight: "80vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          paddingTop: "80px",
        }}
      >
        <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>
          Oh no! Your cart is empty
        </h2>

        <img
          src={emptyCart}
          alt="Empty Cart"
          style={{
            width: "260px",
            maxWidth: "90%",
            height: "auto",
            objectFit: "contain",
            marginBottom: "30px",
          }}
        />

        <button
          onClick={() => navigate("/products")}
          style={{
            padding: "12px 30px",
            background: "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />

      <div
        style={{
          padding:
            window.innerWidth < 640
              ? "100px 15px"
              : window.innerWidth < 1024
                ? "110px 25px"
                : "120px 60px",

          background: "#f5f5f5",
        }}
      >
        {/* TITLE */}
        {/* <h2
          style={{
            color: "#000",
            fontWeight: "700",
            fontSize:
              window.innerWidth < 640
                ? "24px"
                : window.innerWidth < 1024
                  ? "28px"
                  : "32px",
            marginBottom: "30px",
          }}
        >
          My Cart ({totalItems})
        </h2> */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: window.innerWidth < 768 ? "flex-start" : "center",

            flexDirection: window.innerWidth < 768 ? "column" : "row",

            gap: "20px",
            marginTop: "-50px",

            marginBottom: "35px",
          }}
        >
          {/* LEFT */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              {/* ICON */}
              <div
                style={{
                  width: window.innerWidth < 640 ? "55px" : "65px",

                  height: window.innerWidth < 640 ? "55px" : "65px",

                  background: "#eef2ff",

                  borderRadius: "18px",

                  display: "flex",

                  justifyContent: "center",

                  alignItems: "center",

                  fontSize: window.innerWidth < 640 ? "28px" : "34px",
                }}
              >
                🛒
              </div>

              {/* TITLE */}
              <div>
                <h1
                  style={{
                    margin: 0,

                    fontSize: window.innerWidth < 640 ? "32px" : "46px",

                    fontWeight: "800",

                    color: "#111827",
                  }}
                >
                  My Cart ({totalItems})
                </h1>

                <p
                  style={{
                    marginTop: "6px",

                    color: "#16a34a",

                    fontSize: window.innerWidth < 640 ? "14px" : "16px",

                    fontWeight: "600",
                  }}
                >
                  You are saving ₹20 on this order 🎉
                </p>
              </div>
            </div>

            {/* SMALL CARDS */}
            <div
              style={{
                display: "flex",

                gap: "14px",

                flexWrap: "wrap",

                marginTop: "22px",
              }}
            >
              {/* FREE DELIVERY */}
              <div
                style={{
                  background: "#fff",
                  transition: "0.3s ease",

                  padding: "12px 18px",

                  borderRadius: "16px",

                  border: "1px solid #dcfce7",

                  minWidth: "170px",
                }}
              >
                <div
                  style={{
                    color: "#16a34a",
                    fontWeight: "700",
                    fontSize: "18px",
                  }}
                >
                  FREE Delivery
                </div>

                <div
                  style={{
                    color: "#4b5563",
                    marginTop: "4px",
                    fontSize: "14px",
                  }}
                >
                  On orders above ₹99
                </div>
              </div>

              {/* SAVE */}
              <div
                style={{
                  background: "#fff",

                  padding: "12px 18px",

                  borderRadius: "16px",

                  border: "1px solid #ffe4e6",

                  minWidth: "170px",
                }}
              >
                <div
                  style={{
                    color: "#e11d48",
                    fontWeight: "700",
                    fontSize: "18px",
                  }}
                >
                  You Save ₹20
                </div>

                <div
                  style={{
                    color: "#4b5563",
                    marginTop: "4px",
                    fontSize: "14px",
                  }}
                >
                  On this order
                </div>
              </div>

              {/* SAFE */}
              <div
                style={{
                  background: "#fff",

                  padding: "12px 18px",

                  borderRadius: "16px",

                  border: "1px solid #ddd6fe",

                  minWidth: "170px",
                }}
              >
                <div
                  style={{
                    color: "#7c3aed",
                    fontWeight: "700",
                    fontSize: "18px",
                  }}
                >
                  Safe & Secure
                </div>

                <div
                  style={{
                    color: "#4b5563",
                    marginTop: "4px",
                    fontSize: "14px",
                  }}
                >
                  100% Protected
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT BUTTON */}
          {/* RIGHT BUTTON */}
          <button
            onClick={() => navigate("/products")}
            onMouseEnter={(e) => {
              e.target.style.background = "#2563eb";
              e.target.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "#fff";
              e.target.style.color = "#2563eb";
            }}
            style={{
              border: "2px solid #2563eb",

              background: "#fff",

              color: "#2563eb",

              padding: window.innerWidth < 640 ? "12px 20px" : "14px 28px",

              borderRadius: "16px",

              fontWeight: "700",

              cursor: "pointer",

              transition: "0.3s ease",

              fontSize: window.innerWidth < 640 ? "14px" : "16px",
            }}
          >
            ← CONTINUE SHOPPING
          </button>
        </div>

        {/* PRODUCTS */}
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",

              flexDirection: window.innerWidth < 768 ? "column" : "row",

              justifyContent: "space-between",

              alignItems: window.innerWidth < 768 ? "flex-start" : "center",
              background: "#fff",
              padding: "25px",
              borderRadius: "16px",
              marginBottom: "25px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
              flexWrap: "wrap",
            }}
          >
            {/* LEFT */}
            <div
              style={{
                display: "flex",
                gap: "20px",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                width={window.innerWidth < 640 ? 70 : 90}
                style={{
                  objectFit: "contain",
                  borderRadius: "10px",
                }}
              />

              <div>
                <h4
                  style={{
                    fontSize: window.innerWidth < 640 ? "16px" : "20px",
                    fontWeight: "600",
                    marginBottom: "8px",
                  }}
                >
                  {item.title}
                </h4>

                <p
                  style={{
                    fontSize: window.innerWidth < 640 ? "18px" : "24px",
                    fontWeight: "700",
                    color: "#111827",
                  }}
                >
                  ₹{(item.price * item.qty).toFixed(2)}
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "25px",
                flexWrap: "wrap",
                marginTop: "10px",
              }}
            >
              {/* QTY */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "18px",
                  background: "#2563eb",
                  padding: window.innerWidth < 640 ? "8px 16px" : "12px 24px",
                  borderRadius: "40px",
                  color: "#fff",
                }}
              >
                <button
                  onClick={() => decreaseQty(item.id)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#fff",
                    fontSize: "24px",
                    cursor: "pointer",
                  }}
                >
                  −
                </button>

                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                  }}
                >
                  {item.qty}
                </span>

                <button
                  onClick={() => increaseQty(item.id)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#fff",
                    fontSize: "24px",
                    cursor: "pointer",
                  }}
                >
                  +
                </button>
              </div>

              {/* REMOVE */}
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  padding: window.innerWidth < 640 ? "10px 16px" : "12px 22px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontWeight: "600",
                }}
              >
                <MdDelete size={20} />
                Remove
              </button>
            </div>
          </div>
        ))}

        {/* ================= CHECKOUT SECTION ================= */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              window.innerWidth < 1024 ? "1fr" : "1.2fr 0.8fr",
            gap: "30px",
            marginTop: "40px",
            alignItems: "start",
          }}
        >
          {/* LEFT SIDE */}
          <div
            style={{
              background: "#fff",
              padding:
                window.innerWidth < 640
                  ? "18px"
                  : window.innerWidth < 1024
                    ? "22px"
                    : "30px",
              borderRadius: "16px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "25px",
                flexWrap: "wrap",
                gap:
                  window.innerWidth < 640
                    ? "10px"
                    : window.innerWidth < 1024
                      ? "12px"
                      : "15px",
              }}
            >
              <h2
                style={{
                  fontSize:
                    window.innerWidth < 640
                      ? "26px"
                      : window.innerWidth < 1024
                        ? "34px"
                        : "42px",
                  fontWeight: "700",
                }}
              >
                Delivery Info
              </h2>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={handleAddMoreAddress}
                  style={{
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    padding: "12px 20px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  + Add More Address
                </button>

                <button
                  onClick={() => {
                    if (savedAddresses.length > 0) {
                      handleEditAddress(0);
                    } else {
                      alert("No saved address found");
                    }
                  }}
                  style={{
                    background: "#16a34a",
                    color: "#fff",
                    border: "none",
                    padding: "12px 20px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  Edit Address
                </button>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  window.innerWidth < 640 ? "1fr" : "1fr 1fr",
                gap: "15px",
              }}
            >
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={address.fullName}
                onChange={handleChange}
                style={inputStyle}
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={address.phone}
                onChange={handleChange}
                style={inputStyle}
              />

              <input
                type="text"
                name="state"
                placeholder="State"
                value={address.state}
                onChange={handleChange}
                style={inputStyle}
              />

              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={address.pincode}
                onChange={handleChange}
                style={inputStyle}
              />

              <input
                type="text"
                name="country"
                placeholder="Country"
                value={address.country}
                onChange={handleChange}
                style={inputStyle}
              />

              <input
                type="text"
                name="city"
                placeholder="City"
                value={address.city}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>

            <textarea
              rows="4"
              name="fullAddress"
              placeholder="Full Address"
              value={address.fullAddress}
              onChange={handleChange}
              style={{
                ...inputStyle,
                marginTop: "15px",
                padding:
                  window.innerWidth < 640
                    ? "10px"
                    : window.innerWidth < 1024
                      ? "14px"
                      : "18px",
                resize: "none",
              }}
            ></textarea>

            <button
              onClick={handleSaveAddress}
              style={{
                marginTop: "20px",
                background: "#2563eb",
                color: "#fff",
                border: "none",
                padding:
                  window.innerWidth < 640
                    ? "12px 18px"
                    : window.innerWidth < 1024
                      ? "16px 24px"
                      : "20px 30px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Save Address
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
              position: "sticky",
              top: "120px",
            }}
          >
            <h2
              style={{
                fontSize: "26px",
                fontWeight: "700",
                marginBottom: "25px",
              }}
            >
              Bill Details
            </h2>

            {/* ITEMS TOTAL */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "15px",
              }}
            >
              <span>Items Total</span>
              <span>
                <span>
                  {cart.reduce((total, item) => total + item.qty, 0)} Items
                </span>
              </span>
            </div>

            {/* DELIVERY */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "15px",
              }}
            >
              <span>Delivery Charge</span>

              <span
                style={{
                  color: deliveryCharge === 0 ? "green" : "#111",
                  fontWeight: "600",
                }}
              >
                {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
              </span>
            </div>

            {/* HANDLING */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "15px",
              }}
            >
              <span>Handling Charge</span>
              <span>₹5</span>
            </div>

            {/* DISCOUNT */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "15px",
                color: "green",
                fontWeight: "600",
              }}
            >
              <span>Discount</span>
              <span>- ₹{discount}</span>
            </div>

            <hr style={{ margin: "20px 0" }} />

            {/* TOTAL */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "22px",
                fontWeight: "700",
              }}
            >
              <span>Total Price</span>

              <span>₹{Math.max(grandTotal, 0).toFixed(2)}</span>
            </div>

            {/* FREE DELIVERY MESSAGE */}
            {totalPrice < 99 && (
              <div
                style={{
                  background: "#fff7ed",
                  color: "#ea580c",
                  padding: "14px",
                  borderRadius: "10px",
                  marginTop: "20px",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                Add ₹{(99 - totalPrice).toFixed(2)} more for FREE Delivery 🚚
              </div>
            )}

            {totalPrice >= 99 && (
              <div
                style={{
                  background: "#f0fdf4",
                  color: "#166534",
                  padding: "14px",
                  borderRadius: "10px",
                  marginTop: "20px",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                🎉 Congratulations! You unlocked FREE Delivery
              </div>
            )}

            {/* DELIVERY TIME */}
            <div
              style={{
                marginTop: "15px",
                background: "#ecfeff",
                padding: "14px",
                borderRadius: "10px",
                color: "#0f766e",
                fontWeight: "600",
                fontSize: "14px",
              }}
            >
              🚚 Estimated Delivery: 6 to 10 Min
            </div>

            {/* SECURE */}
            <div
              style={{
                marginTop: "15px",
                background: "#f0fdf4",
                padding: "14px",
                borderRadius: "10px",
                color: "#166534",
                fontWeight: "600",
                fontSize: "14px",
              }}
            >
              🔒 100% Secure Payment
            </div>

            {/* PROMO */}
            <div style={{ marginTop: "25px" }}>
              <input
                type="text"
                placeholder="Apply Promo Code"
                style={inputStyle}
              />
            </div>

            {/* CHECKOUT BUTTON */}
            <button
              onClick={handleCheckout}
              style={{
                marginTop: "20px",
                width: "100%",
                background: "#fb641b",
                color: "#fff",
                border: "none",
                padding: "15px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "17px",
                fontWeight: "700",
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
      {showPaymentPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              width: window.innerWidth < 640 ? "90%" : "400px",
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",
                fontSize: "28px",
                fontWeight: "700",
              }}
            >
              Select Payment Method
            </h2>

            <div style={{ marginBottom: "15px" }}>
              <input
                type="radio"
                name="payment"
                value="UPI"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />

              <span style={{ marginLeft: "10px" }}>UPI Payment</span>
            </div>

            <div style={{ marginBottom: "15px" }}>
              <input
                type="radio"
                name="payment"
                value="Card"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />

              <span style={{ marginLeft: "10px" }}>Debit / Credit Card</span>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <input
                type="radio"
                name="payment"
                value="Cash On Delivery"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />

              <span style={{ marginLeft: "10px" }}>Cash On Delivery</span>
            </div>

            <button
              onClick={handlePayment}
              style={{
                width: "100%",
                background: "#16a34a",
                color: "#fff",
                border: "none",
                padding: "14px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "700",
              }}
            >
              Pay Now
            </button>

            <button
              onClick={() => setShowPaymentPopup(false)}
              style={{
                width: "100%",
                marginTop: "10px",
                background: "#ef4444",
                color: "#fff",
                border: "none",
                padding: "14px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "700",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      {showSuccess && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            background: "rgba(0,0,0,0.15)",

            display: "flex",
            justifyContent: "center",
            alignItems: "center",

            zIndex: "99999",
          }}
        >
          <div
            style={{
              width: window.innerWidth < 640 ? "90%" : "360px",
              background: "#fff",
              borderRadius: "20px",
              padding: "30px",
              textAlign: "center",
            }}
          >
            <Lottie
              animationData={successAnimation}
              loop={false}
              style={{
                width: "140px",
                margin: "0 auto",
                background: "transparent",
              }}
            />

            <h1
              style={{
                color: "#16a34a",
                fontSize: "32px",
                fontWeight: "700",
              }}
            >
              Order Successful
            </h1>

            <p
              style={{
                marginTop: "10px",
                color: "#555",
              }}
            >
              Your payment was completed successfully
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
