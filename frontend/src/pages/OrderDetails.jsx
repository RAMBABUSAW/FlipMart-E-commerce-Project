// import React, { useState } from "react";

// import { useParams } from "react-router-dom";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// import { ToastContainer } from "react-toastify";

// import {
//   FaCheckCircle,
//   FaTruck,
//   FaDownload,
//   FaStar,
//   FaHome,
//   FaUser,
//   FaCommentDots,
//   FaChevronRight,
// } from "react-icons/fa";

// const OrderDetails = () => {
//   const { id } = useParams();

//   const orders = JSON.parse(localStorage.getItem("orders")) || [];

//   const order = orders.find((item) => item.id.toString() === id);

//   const [reason, setReason] = useState("");

//   const [image, setImage] = useState(null);
//   const [rating, setRating] = useState(0);

//   if (!order) {
//     return <h1>Order Not Found</h1>;
//   }

//   return (
//     <div
//       style={{
//         padding: window.innerWidth <= 768 ? "75px 10px" : "110px 30px",

//         background: "#f1f3f6",

//         minHeight: "100vh",
//       }}
//     >
//       <div
//         style={{
//           display: "grid",

//           gridTemplateColumns: window.innerWidth <= 900 ? "1fr" : "2fr 1fr",

//           gap: "20px",
//         }}
//       >
//         {/* LEFT */}

//         <div>
//           {order.products.map((item) => (
//             <div
//               key={item.id}
//               style={{
//                 background: "#fff",

//                 borderRadius: "10px",

//                 overflow: "hidden",

//                 marginBottom: "20px",

//                 boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
//               }}
//             >
//               {/* TOP PRODUCT */}

//               <div
//                 style={{
//                   display: "flex",

//                   justifyContent: "space-between",

//                   alignItems: "center",

//                   gap: "15px",

//                   padding: window.innerWidth <= 768 ? "12px" : "25px",

//                   borderBottom: "1px solid #eee",
//                 }}
//               >
//                 <div style={{ flex: 1 }}>
//                   <h1
//                     style={{
//                       fontSize: window.innerWidth <= 768 ? "14px" : "20px",

//                       marginBottom: "8px",

//                       color: "#111827",
//                     }}
//                   >
//                     {item.name}
//                   </h1>

//                   <p
//                     style={{
//                       color: "#666",

//                       marginBottom: "8px",

//                       fontSize: window.innerWidth <= 768 ? "12px" : "16px",
//                     }}
//                   >
//                     Qty : {item.quantity}
//                   </p>

//                   <h2
//                     style={{
//                       fontSize: window.innerWidth <= 768 ? "16px" : "20px",

//                       color: "#111827",
//                     }}
//                   >
//                     ₹{item.price}
//                   </h2>
//                 </div>

//                 <img
//                   src={item.image}
//                   alt=""
//                   style={{
//                     width: window.innerWidth <= 768 ? "80px" : "140px",

//                     height: window.innerWidth <= 768 ? "80px" : "140px",

//                     objectFit: "contain",

//                     background: "#f8fafc",

//                     padding: "8px",

//                     borderRadius: "10px",
//                   }}
//                 />
//               </div>

//               {/* TIMELINE */}

//               <div
//                 style={{
//                   padding: window.innerWidth <= 768 ? "15px" : "30px",

//                   borderBottom: "1px solid #eee",
//                 }}
//               >
//                 <div
//                   style={{
//                     display: "flex",

//                     gap: "12px",

//                     marginBottom: "20px",
//                   }}
//                 >
//                   <FaCheckCircle
//                     color="green"
//                     size={window.innerWidth <= 768 ? 18 : 24}
//                   />

//                   <div>
//                     <h3
//                       style={{
//                         marginBottom: "5px",

//                         fontSize: window.innerWidth <= 768 ? "14px" : "18px",
//                       }}
//                     >
//                       Order Confirmed
//                     </h3>

//                     <p
//                       style={{
//                         color: "#666",

//                         fontSize: window.innerWidth <= 768 ? "12px" : "15px",
//                       }}
//                     >
//                       {order.orderDate}
//                     </p>
//                   </div>
//                 </div>

//                 <div
//                   style={{
//                     display: "flex",

//                     gap: "12px",
//                   }}
//                 >
//                   <FaTruck
//                     color="#2563eb"
//                     size={window.innerWidth <= 768 ? 18 : 24}
//                   />

//                   <div>
//                     <h3
//                       style={{
//                         marginBottom: "5px",

//                         fontSize: window.innerWidth <= 768 ? "14px" : "18px",
//                       }}
//                     >
//                       Out For Delivery
//                     </h3>

//                     <p
//                       style={{
//                         color: "#666",

//                         fontSize: window.innerWidth <= 768 ? "12px" : "15px",
//                       }}
//                     >
//                       Expected Today by 7 PM
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* CHAT */}

//               <div
//                 style={{
//                   padding: window.innerWidth <= 768 ? "15px" : "25px",

//                   borderBottom: "1px solid #eee",

//                   display: "flex",

//                   justifyContent: "center",

//                   alignItems: "center",

//                   gap: "10px",

//                   cursor: "pointer",

//                   fontWeight: "600",

//                   color: "#111827",

//                   fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//                 }}
//               >
//                 <FaCommentDots />
//                 Chat with us
//               </div>

//               {/* RATING */}

//               <div
//                 style={{
//                   padding: window.innerWidth <= 768 ? "15px" : "25px",

//                   borderBottom: "1px solid #eee",
//                 }}
//               >
//                 <h2
//                   style={{
//                     marginBottom: "15px",

//                     fontSize: window.innerWidth <= 768 ? "18px" : "20px",

//                     color: "#111827",
//                   }}
//                 >
//                   Rate your experience
//                 </h2>

//                 <div
//                   style={{
//                     background: "#f9fafb",

//                     borderRadius: "10px",

//                     padding: window.innerWidth <= 768 ? "15px" : "25px",
//                   }}
//                 >
//                   <p
//                     style={{
//                       marginBottom: "15px",

//                       color: "#444",

//                       fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//                     }}
//                   >
//                     Rate the product
//                   </p>

//                   <div
//                     style={{
//                       display: "flex",

//                       gap: window.innerWidth <= 768 ? "12px" : "20px",

//                       fontSize: window.innerWidth <= 768 ? "18px" : "20px",

//                       color: "#f59e0b",
//                     }}
//                   >
//                     {[1, 2, 3, 4, 5].map((star) => (
//                       <FaStar
//                         key={star}
//                         onClick={() => setRating(star)}
//                         style={{
//                           cursor: "pointer",

//                           color: star <= rating ? "#f59e0b" : "#d1d5db",
//                         }}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* RETURN */}

//               <div
//                 style={{
//                   padding: window.innerWidth <= 768 ? "15px" : "25px",

//                   borderBottom: "1px solid #eee",
//                 }}
//               >
//                 <h2
//                   style={{
//                     marginBottom: "15px",

//                     fontSize: window.innerWidth <= 768 ? "22px" : "28px",
//                   }}
//                 >
//                   Return Product
//                 </h2>

//                 <textarea
//                   placeholder="Describe your issue"
//                   value={reason}
//                   onChange={(e) => setReason(e.target.value)}
//                   style={{
//                     width: "100%",

//                     height: window.innerWidth <= 768 ? "100px" : "120px",

//                     border: "1px solid #ddd",

//                     borderRadius: "10px",

//                     padding: "15px",

//                     resize: "none",

//                     outline: "none",

//                     marginBottom: "15px",

//                     fontSize: window.innerWidth <= 768 ? "13px" : "15px",
//                   }}
//                 />

//                 <div
//                   style={{
//                     display: "flex",

//                     flexDirection: window.innerWidth <= 768 ? "column" : "row",

//                     gap: "15px",
//                   }}
//                 >
//                   <label
//                     style={{
//                       background: "linear-gradient(to right,#2563eb,#1d4ed8)",

//                       color: "#fff",

//                       padding: window.innerWidth <= 768 ? "12px" : "12px 22px",

//                       borderRadius: "10px",

//                       cursor: "pointer",

//                       fontWeight: "600",

//                       textAlign: "center",
//                     }}
//                   >
//                     Upload Product Image
//                     <input
//                       type="file"
//                       hidden
//                       onChange={(e) => setImage(e.target.files[0])}
//                     />
//                   </label>

//                   <button
//                     onClick={() => toast.success("Return Request Submitted")}
//                     style={{
//                       background: "linear-gradient(to right,#ef4444,#dc2626)",

//                       color: "#fff",

//                       border: "none",

//                       padding: window.innerWidth <= 768 ? "12px" : "14px 28px",

//                       borderRadius: "10px",

//                       cursor: "pointer",

//                       fontWeight: "700",

//                       fontSize: window.innerWidth <= 768 ? "14px" : "15px",
//                     }}
//                   >
//                     Request Return
//                   </button>
//                 </div>

//                 {image && (
//                   <img
//                     src={URL.createObjectURL(image)}
//                     alt=""
//                     style={{
//                       width: window.innerWidth <= 768 ? "120px" : "180px",

//                       marginTop: "20px",

//                       borderRadius: "10px",
//                     }}
//                   />
//                 )}
//               </div>

//               {/* RECENT ISSUES */}

//               <div
//                 style={{
//                   padding: window.innerWidth <= 768 ? "15px" : "25px",
//                 }}
//               >
//                 <div
//                   style={{
//                     display: "flex",

//                     justifyContent: "space-between",

//                     alignItems: "center",

//                     marginBottom: "15px",
//                   }}
//                 >
//                   <h2
//                     style={{
//                       fontSize: window.innerWidth <= 768 ? "22px" : "28px",
//                     }}
//                   >
//                     Recent issues
//                   </h2>

//                   <span
//                     style={{
//                       color: "#2563eb",

//                       fontWeight: "600",

//                       cursor: "pointer",

//                       fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//                     }}
//                   >
//                     View All
//                   </span>
//                 </div>

//                 <div
//                   style={{
//                     background: "#f9fafb",

//                     padding: window.innerWidth <= 768 ? "15px" : "20px",

//                     borderRadius: "10px",

//                     display: "flex",

//                     justifyContent: "space-between",

//                     alignItems: "center",

//                     gap: "10px",
//                   }}
//                 >
//                   <div>
//                     <h3
//                       style={{
//                         marginBottom: "10px",

//                         fontSize: window.innerWidth <= 768 ? "14px" : "18px",
//                       }}
//                     >
//                       I want to report a misconduct by the delivery executive
//                     </h3>

//                     <p
//                       style={{
//                         color: "green",

//                         fontWeight: "600",

//                         fontSize: window.innerWidth <= 768 ? "13px" : "15px",
//                       }}
//                     >
//                       Resolved
//                     </p>
//                   </div>

//                   <FaChevronRight />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* RIGHT */}

//         <div>
//           {/* DELIVERY DETAILS */}

//           <div
//             style={{
//               background: "#fff",

//               borderRadius: "10px",

//               padding: window.innerWidth <= 768 ? "15px" : "25px",

//               marginBottom: "20px",

//               boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
//             }}
//           >
//             <h2
//               style={{
//                 marginBottom: "20px",

//                 fontSize: window.innerWidth <= 768 ? "22px" : "30px",
//               }}
//             >
//               Delivery details
//             </h2>

//             <div
//               style={{
//                 background: "#f9fafb",

//                 borderRadius: "10px",

//                 padding: window.innerWidth <= 768 ? "15px" : "20px",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",

//                   gap: "12px",

//                   marginBottom: "20px",
//                 }}
//               >
//                 <FaHome size={18} />

//                 <div>
//                   <h3
//                     style={{
//                       marginBottom: "8px",

//                       fontSize: window.innerWidth <= 768 ? "15px" : "18px",
//                     }}
//                   >
//                     Home
//                   </h3>

//                   <p
//                     style={{
//                       color: "#666",

//                       fontSize: window.innerWidth <= 768 ? "13px" : "15px",
//                     }}
//                   >
//                     {order.address}
//                   </p>
//                 </div>
//               </div>

//               <div
//                 style={{
//                   display: "flex",

//                   gap: "12px",
//                 }}
//               >
//                 <FaUser size={18} />

//                 <div>
//                   <h3
//                     style={{
//                       marginBottom: "8px",

//                       fontSize: window.innerWidth <= 768 ? "15px" : "18px",
//                     }}
//                   >
//                     Rambabu Saw
//                   </h3>

//                   <p
//                     style={{
//                       color: "#666",

//                       fontSize: window.innerWidth <= 768 ? "13px" : "15px",
//                     }}
//                   >
//                     8409990445
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* PRICE DETAILS */}

//           <div
//             style={{
//               background: "#fff",

//               borderRadius: "10px",

//               padding: window.innerWidth <= 768 ? "15px" : "25px",

//               boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
//             }}
//           >
//             <h2
//               style={{
//                 marginBottom: "20px",

//                 fontSize: window.innerWidth <= 768 ? "22px" : "30px",
//               }}
//             >
//               Price details
//             </h2>

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 marginBottom: "15px",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//               }}
//             >
//               <span>Listing price</span>

//               <span
//                 style={{
//                   textDecoration: "line-through",

//                   color: "#666",
//                 }}
//               >
//                 ₹1999
//               </span>
//             </div>

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 marginBottom: "15px",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//               }}
//             >
//               <span>Special price</span>

//               <span>₹{order.totalPrice}</span>
//             </div>

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 marginBottom: "20px",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//               }}
//             >
//               <span>Total fees</span>

//               <span>₹26</span>
//             </div>

//             <hr
//               style={{
//                 marginBottom: "20px",
//               }}
//             />

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 marginBottom: "20px",

//                 fontWeight: "700",

//                 fontSize: window.innerWidth <= 768 ? "18px" : "22px",
//               }}
//             >
//               <span>Total amount</span>

//               <span>₹{order.totalPrice}</span>
//             </div>

//             <div
//               style={{
//                 background: "#f9fafb",

//                 borderRadius: "10px",

//                 padding: "15px",

//                 marginBottom: "20px",

//                 display: "flex",

//                 justifyContent: "space-between",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//               }}
//             >
//               <span>Paid By</span>

//               <span>{order.paymentStatus}</span>
//             </div>

//             {/* INVOICE */}

//             <button
//               onClick={() => window.print()}
//               style={{
//                 width: "100%",

//                 background: "linear-gradient(to right,#2563eb,#1d4ed8)",

//                 color: "#fff",

//                 border: "none",

//                 padding: window.innerWidth <= 768 ? "12px" : "16px",

//                 borderRadius: "10px",

//                 cursor: "pointer",

//                 fontWeight: "700",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",

//                 display: "flex",

//                 justifyContent: "center",

//                 alignItems: "center",

//                 gap: "10px",
//               }}
//             >
//               <FaDownload />
//               Download Invoice
//             </button>
//           </div>
//         </div>
//       </div>

//       <ToastContainer />
//     </div>
//   );
// };

// export default OrderDetails;

// import React, { useState } from "react";

// import { useParams } from "react-router-dom";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// import { ToastContainer } from "react-toastify";

// import {
//   FaCheckCircle,
//   FaTruck,
//   FaDownload,
//   FaStar,
//   FaHome,
//   FaUser,
//   FaCommentDots,
//   FaChevronRight,
// } from "react-icons/fa";

// const OrderDetails = () => {
//   // ✅ FIX
//   const { id, productId } = useParams();

//   const orders = JSON.parse(localStorage.getItem("orders")) || [];

//   const order = orders.find((item) => String(item._id) === String(id));

//   // ✅ SINGLE PRODUCT FIX
//   const singleProduct = order?.products?.find(
//     (item) => String(item.id) === String(productId),
//   );

//   const [reason, setReason] = useState("");

//   const [image, setImage] = useState(null);
//   const [rating, setRating] = useState(0);

//   if (!order || !singleProduct) {
//     return <h1>Order Not Found</h1>;
//   }

//   return (
//     <div
//       style={{
//         padding: window.innerWidth <= 768 ? "75px 10px" : "110px 30px",

//         background: "#f1f3f6",

//         minHeight: "100vh",
//       }}
//     >
//       <div
//         style={{
//           display: "grid",

//           gridTemplateColumns: window.innerWidth <= 900 ? "1fr" : "2fr 1fr",

//           gap: "20px",
//         }}
//       >
//         {/* LEFT */}

//         <div>
//           {/* ✅ SINGLE PRODUCT CARD */}

//           <div
//             style={{
//               background: "#fff",

//               borderRadius: "10px",

//               overflow: "hidden",

//               marginBottom: "20px",

//               boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
//             }}
//           >
//             {/* TOP PRODUCT */}

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 alignItems: "center",

//                 gap: "15px",

//                 padding: window.innerWidth <= 768 ? "12px" : "25px",

//                 borderBottom: "1px solid #eee",
//               }}
//             >
//               <div style={{ flex: 1 }}>
//                 <h1
//                   style={{
//                     fontSize: window.innerWidth <= 768 ? "14px" : "20px",

//                     marginBottom: "8px",

//                     color: "#111827",
//                   }}
//                 >
//                   {singleProduct.name}
//                 </h1>

//                 <p
//                   style={{
//                     color: "#666",

//                     marginBottom: "8px",

//                     fontSize: window.innerWidth <= 768 ? "12px" : "16px",
//                   }}
//                 >
//                   Qty : {singleProduct.quantity}
//                 </p>

//                 <h2
//                   style={{
//                     fontSize: window.innerWidth <= 768 ? "16px" : "20px",

//                     color: "#111827",
//                   }}
//                 >
//                   ₹{singleProduct.price}
//                 </h2>
//               </div>

//               <img
//                 src={singleProduct.image}
//                 alt=""
//                 style={{
//                   width: window.innerWidth <= 768 ? "80px" : "140px",

//                   height: window.innerWidth <= 768 ? "80px" : "140px",

//                   objectFit: "contain",

//                   background: "#f8fafc",

//                   padding: "8px",

//                   borderRadius: "10px",
//                 }}
//               />
//             </div>

//             {/* TIMELINE */}

//             <div
//               style={{
//                 padding: window.innerWidth <= 768 ? "15px" : "30px",

//                 borderBottom: "1px solid #eee",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",

//                   gap: "12px",

//                   marginBottom: "20px",
//                 }}
//               >
//                 <FaCheckCircle
//                   color="green"
//                   size={window.innerWidth <= 768 ? 18 : 24}
//                 />

//                 <div>
//                   <h3
//                     style={{
//                       marginBottom: "5px",

//                       fontSize: window.innerWidth <= 768 ? "14px" : "18px",
//                     }}
//                   >
//                     Order Confirmed
//                   </h3>

//                   <p
//                     style={{
//                       color: "#666",

//                       fontSize: window.innerWidth <= 768 ? "12px" : "15px",
//                     }}
//                   >
//                     {order.orderDate}
//                   </p>
//                 </div>
//               </div>

//               <div
//                 style={{
//                   display: "flex",

//                   gap: "12px",
//                 }}
//               >
//                 <FaTruck
//                   color="#2563eb"
//                   size={window.innerWidth <= 768 ? 18 : 24}
//                 />

//                 <div>
//                   <h3
//                     style={{
//                       marginBottom: "5px",

//                       fontSize: window.innerWidth <= 768 ? "14px" : "18px",
//                     }}
//                   >
//                     Out For Delivery
//                   </h3>

//                   <p
//                     style={{
//                       color: "#666",

//                       fontSize: window.innerWidth <= 768 ? "12px" : "15px",
//                     }}
//                   >
//                     Expected Today by 7 PM
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* CHAT */}

//             <div
//               style={{
//                 padding: window.innerWidth <= 768 ? "15px" : "25px",

//                 borderBottom: "1px solid #eee",

//                 display: "flex",

//                 justifyContent: "center",

//                 alignItems: "center",

//                 gap: "10px",

//                 cursor: "pointer",

//                 fontWeight: "600",

//                 color: "#111827",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//               }}
//             >
//               <FaCommentDots />
//               Chat with us
//             </div>

//             {/* RATING */}

//             <div
//               style={{
//                 padding: window.innerWidth <= 768 ? "15px" : "25px",

//                 borderBottom: "1px solid #eee",
//               }}
//             >
//               <h2
//                 style={{
//                   marginBottom: "15px",

//                   fontSize: window.innerWidth <= 768 ? "18px" : "20px",

//                   color: "#111827",
//                 }}
//               >
//                 Rate your experience
//               </h2>

//               <div
//                 style={{
//                   background: "#f9fafb",

//                   borderRadius: "10px",

//                   padding: window.innerWidth <= 768 ? "15px" : "25px",
//                 }}
//               >
//                 <p
//                   style={{
//                     marginBottom: "15px",

//                     color: "#444",

//                     fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//                   }}
//                 >
//                   Rate the product
//                 </p>

//                 <div
//                   style={{
//                     display: "flex",

//                     gap: window.innerWidth <= 768 ? "12px" : "20px",

//                     fontSize: window.innerWidth <= 768 ? "18px" : "20px",

//                     color: "#f59e0b",
//                   }}
//                 >
//                   {[1, 2, 3, 4, 5].map((star) => (
//                     <FaStar
//                       key={star}
//                       onClick={() => setRating(star)}
//                       style={{
//                         cursor: "pointer",

//                         color: star <= rating ? "#f59e0b" : "#d1d5db",
//                       }}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* RETURN */}

//             <div
//               style={{
//                 padding: window.innerWidth <= 768 ? "15px" : "25px",

//                 borderBottom: "1px solid #eee",
//               }}
//             >
//               <h2
//                 style={{
//                   marginBottom: "15px",

//                   fontSize: window.innerWidth <= 768 ? "22px" : "28px",
//                 }}
//               >
//                 Return Product
//               </h2>

//               <textarea
//                 placeholder="Describe your issue"
//                 value={reason}
//                 onChange={(e) => setReason(e.target.value)}
//                 style={{
//                   width: "100%",

//                   height: window.innerWidth <= 768 ? "100px" : "120px",

//                   border: "1px solid #ddd",

//                   borderRadius: "10px",

//                   padding: "15px",

//                   resize: "none",

//                   outline: "none",

//                   marginBottom: "15px",

//                   fontSize: window.innerWidth <= 768 ? "13px" : "15px",
//                 }}
//               />

//               <div
//                 style={{
//                   display: "flex",

//                   flexDirection: window.innerWidth <= 768 ? "column" : "row",

//                   gap: "15px",
//                 }}
//               >
//                 <label
//                   style={{
//                     background: "linear-gradient(to right,#2563eb,#1d4ed8)",

//                     color: "#fff",

//                     padding: window.innerWidth <= 768 ? "12px" : "12px 22px",

//                     borderRadius: "10px",

//                     cursor: "pointer",

//                     fontWeight: "600",

//                     textAlign: "center",
//                   }}
//                 >
//                   Upload Product Image
//                   <input
//                     type="file"
//                     hidden
//                     onChange={(e) => setImage(e.target.files[0])}
//                   />
//                 </label>

//                 <button
//                   onClick={() => toast.success("Return Request Submitted")}
//                   style={{
//                     background: "linear-gradient(to right,#ef4444,#dc2626)",

//                     color: "#fff",

//                     border: "none",

//                     padding: window.innerWidth <= 768 ? "12px" : "14px 28px",

//                     borderRadius: "10px",

//                     cursor: "pointer",

//                     fontWeight: "700",

//                     fontSize: window.innerWidth <= 768 ? "14px" : "15px",
//                   }}
//                 >
//                   Request Return
//                 </button>
//               </div>

//               {image && (
//                 <img
//                   src={URL.createObjectURL(image)}
//                   alt=""
//                   style={{
//                     width: window.innerWidth <= 768 ? "120px" : "180px",

//                     marginTop: "20px",

//                     borderRadius: "10px",
//                   }}
//                 />
//               )}
//             </div>

//             {/* RECENT ISSUES */}

//             <div
//               style={{
//                 padding: window.innerWidth <= 768 ? "15px" : "25px",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",

//                   justifyContent: "space-between",

//                   alignItems: "center",

//                   marginBottom: "15px",
//                 }}
//               >
//                 <h2
//                   style={{
//                     fontSize: window.innerWidth <= 768 ? "22px" : "28px",
//                   }}
//                 >
//                   Recent issues
//                 </h2>

//                 <span
//                   style={{
//                     color: "#2563eb",

//                     fontWeight: "600",

//                     cursor: "pointer",

//                     fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//                   }}
//                 >
//                   View All
//                 </span>
//               </div>

//               <div
//                 style={{
//                   background: "#f9fafb",

//                   padding: window.innerWidth <= 768 ? "15px" : "20px",

//                   borderRadius: "10px",

//                   display: "flex",

//                   justifyContent: "space-between",

//                   alignItems: "center",

//                   gap: "10px",
//                 }}
//               >
//                 <div>
//                   <h3
//                     style={{
//                       marginBottom: "10px",

//                       fontSize: window.innerWidth <= 768 ? "14px" : "18px",
//                     }}
//                   >
//                     I want to report a misconduct by the delivery executive
//                   </h3>

//                   <p
//                     style={{
//                       color: "green",

//                       fontWeight: "600",

//                       fontSize: window.innerWidth <= 768 ? "13px" : "15px",
//                     }}
//                   >
//                     Resolved
//                   </p>
//                 </div>

//                 <FaChevronRight />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT */}

//         <div>
//           {/* DELIVERY DETAILS */}

//           <div
//             style={{
//               background: "#fff",

//               borderRadius: "10px",

//               padding: window.innerWidth <= 768 ? "15px" : "25px",

//               marginBottom: "20px",

//               boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
//             }}
//           >
//             <h2
//               style={{
//                 marginBottom: "20px",

//                 fontSize: window.innerWidth <= 768 ? "22px" : "30px",
//               }}
//             >
//               Delivery details
//             </h2>

//             <div
//               style={{
//                 background: "#f9fafb",

//                 borderRadius: "10px",

//                 padding: window.innerWidth <= 768 ? "15px" : "20px",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",

//                   gap: "12px",

//                   marginBottom: "20px",
//                 }}
//               >
//                 <FaHome size={18} />

//                 <div>
//                   <h3
//                     style={{
//                       marginBottom: "8px",

//                       fontSize: window.innerWidth <= 768 ? "15px" : "18px",
//                     }}
//                   >
//                     Home
//                   </h3>

//                   <p
//                     style={{
//                       color: "#666",

//                       fontSize: window.innerWidth <= 768 ? "13px" : "15px",
//                     }}
//                   >
//                     {order.address}
//                   </p>
//                 </div>
//               </div>

//               <div
//                 style={{
//                   display: "flex",

//                   gap: "12px",
//                 }}
//               >
//                 <FaUser size={18} />

//                 <div>
//                   <h3
//                     style={{
//                       marginBottom: "8px",

//                       fontSize: window.innerWidth <= 768 ? "15px" : "18px",
//                     }}
//                   >
//                     Rambabu Saw
//                   </h3>

//                   <p
//                     style={{
//                       color: "#666",

//                       fontSize: window.innerWidth <= 768 ? "13px" : "15px",
//                     }}
//                   >
//                     8409990445
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* PRICE DETAILS */}

//           <div
//             style={{
//               background: "#fff",

//               borderRadius: "10px",

//               padding: window.innerWidth <= 768 ? "15px" : "25px",

//               boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
//             }}
//           >
//             <h2
//               style={{
//                 marginBottom: "20px",

//                 fontSize: window.innerWidth <= 768 ? "22px" : "30px",
//               }}
//             >
//               Price details
//             </h2>

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 marginBottom: "15px",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//               }}
//             >
//               <span>Listing price</span>

//               <span
//                 style={{
//                   textDecoration: "line-through",

//                   color: "#666",
//                 }}
//               >
//                 ₹1999
//               </span>
//             </div>

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 marginBottom: "15px",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//               }}
//             >
//               <span>Special price</span>

//               <span>₹{singleProduct.price}</span>
//             </div>

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 marginBottom: "20px",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//               }}
//             >
//               <span>Total fees</span>

//               <span>₹26</span>
//             </div>

//             <hr
//               style={{
//                 marginBottom: "20px",
//               }}
//             />

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 marginBottom: "20px",

//                 fontWeight: "700",

//                 fontSize: window.innerWidth <= 768 ? "18px" : "22px",
//               }}
//             >
//               <span>Total amount</span>

//               <span>₹{singleProduct.price}</span>
//             </div>

//             <div
//               style={{
//                 background: "#f9fafb",

//                 borderRadius: "10px",

//                 padding: "15px",

//                 marginBottom: "20px",

//                 display: "flex",

//                 justifyContent: "space-between",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//               }}
//             >
//               <span>Paid By</span>

//               <span>{order.paymentStatus}</span>
//             </div>

//             {/* INVOICE */}

//             <button
//               onClick={() => window.print()}
//               style={{
//                 width: "100%",

//                 background: "linear-gradient(to right,#2563eb,#1d4ed8)",

//                 color: "#fff",

//                 border: "none",

//                 padding: window.innerWidth <= 768 ? "12px" : "16px",

//                 borderRadius: "10px",

//                 cursor: "pointer",

//                 fontWeight: "700",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",

//                 display: "flex",

//                 justifyContent: "center",

//                 alignItems: "center",

//                 gap: "10px",
//               }}
//             >
//               <FaDownload />
//               Download Invoice
//             </button>
//           </div>
//         </div>
//       </div>

//       <ToastContainer />
//     </div>
//   );
// };

// export default OrderDetails;

// import React, { useState, useEffect } from "react";
// import { useUser } from "@clerk/clerk-react";

// import { useParams, useNavigate } from "react-router-dom";

// import axios from "axios";

// import { toast } from "react-toastify";

// import "react-toastify/dist/ReactToastify.css";

// import { ToastContainer } from "react-toastify";

// import {
//   FaCheckCircle,
//   FaTruck,
//   FaDownload,
//   FaStar,
//   FaHome,
//   FaUser,
//   FaCommentDots,
//   FaChevronRight,
// } from "react-icons/fa";

// const OrderDetails = () => {
//   const { id } = useParams();

//   const navigate = useNavigate();
//   const { user } = useUser();

//   const [order, setOrder] = useState(null);

//   const [reason, setReason] = useState("");

//   const [image, setImage] = useState(null);

//   const [rating, setRating] = useState(0);

//   useEffect(() => {
//     if (user) {
//       fetchOrder();
//     }
//   }, [user]);

//   const fetchOrder = async () => {
//     try {
//       const res = await axios.get(`http://localhost:5000/orders/${user?.id}`);

//       const foundOrder = res.data.find(
//         (item) => String(item._id) === String(id),
//       );

//       setOrder(foundOrder);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   if (!order) {
//     return (
//       <div
//         style={{
//           height: "100vh",
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           fontSize: "28px",
//           fontWeight: "700",
//         }}
//       >
//         Order Not Found
//       </div>
//     );
//   }

//   return (
//     <div
//       style={{
//         padding: window.innerWidth <= 768 ? "75px 10px" : "110px 30px",

//         background: "#f1f3f6",

//         minHeight: "100vh",
//       }}
//     >
//       <div
//         style={{
//           display: "grid",

//           gridTemplateColumns: window.innerWidth <= 900 ? "1fr" : "2fr 1fr",

//           gap: "20px",
//         }}
//       >
//         {/* LEFT */}

//         <div>
//           <div
//             style={{
//               background: "#fff",

//               borderRadius: "10px",

//               overflow: "hidden",

//               marginBottom: "20px",

//               boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
//             }}
//           >
//             {/* TOP PRODUCT */}

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 alignItems: "center",

//                 gap: "15px",

//                 padding: window.innerWidth <= 768 ? "12px" : "25px",

//                 borderBottom: "1px solid #eee",
//               }}
//             >
//               <div style={{ flex: 1 }}>
//                 <h1
//                   style={{
//                     fontSize: window.innerWidth <= 768 ? "14px" : "20px",

//                     marginBottom: "8px",

//                     color: "#111827",
//                   }}
//                 >
//                   {order.title}
//                 </h1>

//                 <p
//                   style={{
//                     color: "#666",

//                     marginBottom: "8px",

//                     fontSize: window.innerWidth <= 768 ? "12px" : "16px",
//                   }}
//                 >
//                   Qty : {order.quantity}
//                 </p>

//                 <h2
//                   style={{
//                     fontSize: window.innerWidth <= 768 ? "16px" : "20px",

//                     color: "#111827",
//                   }}
//                 >
//                   ₹{order.price}
//                 </h2>
//               </div>

//               <img
//                 src={order.image}
//                 alt=""
//                 style={{
//                   width: window.innerWidth <= 768 ? "80px" : "140px",

//                   height: window.innerWidth <= 768 ? "80px" : "140px",

//                   objectFit: "contain",

//                   background: "#f8fafc",

//                   padding: "8px",

//                   borderRadius: "10px",
//                 }}
//               />
//             </div>

//             {/* TIMELINE */}

//             <div
//               style={{
//                 padding: window.innerWidth <= 768 ? "15px" : "30px",

//                 borderBottom: "1px solid #eee",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",

//                   gap: "12px",

//                   marginBottom: "20px",
//                 }}
//               >
//                 <FaCheckCircle
//                   color="green"
//                   size={window.innerWidth <= 768 ? 18 : 24}
//                 />

//                 <div>
//                   <h3
//                     style={{
//                       marginBottom: "5px",

//                       fontSize: window.innerWidth <= 768 ? "14px" : "18px",
//                     }}
//                   >
//                     Order Confirmed
//                   </h3>

//                   <p
//                     style={{
//                       color: "#666",

//                       fontSize: window.innerWidth <= 768 ? "12px" : "15px",
//                     }}
//                   >
//                     Your order has been placed successfully
//                   </p>
//                 </div>
//               </div>

//               <div
//                 style={{
//                   display: "flex",

//                   gap: "12px",
//                 }}
//               >
//                 <FaTruck
//                   color="#2563eb"
//                   size={window.innerWidth <= 768 ? 18 : 24}
//                 />

//                 <div>
//                   <h3
//                     style={{
//                       marginBottom: "5px",

//                       fontSize: window.innerWidth <= 768 ? "14px" : "18px",
//                     }}
//                   >
//                     Out For Delivery
//                   </h3>

//                   <p
//                     style={{
//                       color: "#666",

//                       fontSize: window.innerWidth <= 768 ? "12px" : "15px",
//                     }}
//                   >
//                     Expected Today by 7 PM
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* CHAT */}

//             <div
//               style={{
//                 padding: window.innerWidth <= 768 ? "15px" : "25px",

//                 borderBottom: "1px solid #eee",

//                 display: "flex",

//                 justifyContent: "center",

//                 alignItems: "center",

//                 gap: "10px",

//                 cursor: "pointer",

//                 fontWeight: "600",

//                 color: "#111827",

//                 fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//               }}
//             >
//               <FaCommentDots />
//               Chat with us
//             </div>

//             {/* RATING */}

//             <div
//               style={{
//                 padding: window.innerWidth <= 768 ? "15px" : "25px",

//                 borderBottom: "1px solid #eee",
//               }}
//             >
//               <h2
//                 style={{
//                   marginBottom: "15px",

//                   fontSize: window.innerWidth <= 768 ? "18px" : "20px",

//                   color: "#111827",
//                 }}
//               >
//                 Rate your experience
//               </h2>

//               <div
//                 style={{
//                   background: "#f9fafb",

//                   borderRadius: "10px",

//                   padding: window.innerWidth <= 768 ? "15px" : "25px",
//                 }}
//               >
//                 <p
//                   style={{
//                     marginBottom: "15px",

//                     color: "#444",

//                     fontSize: window.innerWidth <= 768 ? "14px" : "16px",
//                   }}
//                 >
//                   Rate the product
//                 </p>

//                 <div
//                   style={{
//                     display: "flex",

//                     gap: window.innerWidth <= 768 ? "12px" : "20px",

//                     fontSize: window.innerWidth <= 768 ? "18px" : "20px",

//                     color: "#f59e0b",
//                   }}
//                 >
//                   {[1, 2, 3, 4, 5].map((star) => (
//                     <FaStar
//                       key={star}
//                       onClick={() => setRating(star)}
//                       style={{
//                         cursor: "pointer",

//                         color: star <= rating ? "#f59e0b" : "#d1d5db",
//                       }}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* RETURN */}

//             <div
//               style={{
//                 padding: window.innerWidth <= 768 ? "15px" : "25px",
//               }}
//             >
//               <h2
//                 style={{
//                   marginBottom: "15px",

//                   fontSize: window.innerWidth <= 768 ? "22px" : "28px",
//                 }}
//               >
//                 Return Product
//               </h2>

//               <textarea
//                 placeholder="Describe your issue"
//                 value={reason}
//                 onChange={(e) => setReason(e.target.value)}
//                 style={{
//                   width: "100%",

//                   height: window.innerWidth <= 768 ? "100px" : "120px",

//                   border: "1px solid #ddd",

//                   borderRadius: "10px",

//                   padding: "15px",

//                   resize: "none",

//                   outline: "none",

//                   marginBottom: "15px",

//                   fontSize: window.innerWidth <= 768 ? "13px" : "15px",
//                 }}
//               />

//               <div
//                 style={{
//                   display: "flex",

//                   flexDirection: window.innerWidth <= 768 ? "column" : "row",

//                   gap: "15px",
//                 }}
//               >
//                 <label
//                   style={{
//                     background: "linear-gradient(to right,#2563eb,#1d4ed8)",

//                     color: "#fff",

//                     padding: window.innerWidth <= 768 ? "12px" : "12px 22px",

//                     borderRadius: "10px",

//                     cursor: "pointer",

//                     fontWeight: "600",

//                     textAlign: "center",
//                   }}
//                 >
//                   Upload Product Image
//                   <input
//                     type="file"
//                     hidden
//                     onChange={(e) => setImage(e.target.files[0])}
//                   />
//                 </label>

//                 <button
//                   onClick={() => toast.success("Return Request Submitted")}
//                   style={{
//                     background: "linear-gradient(to right,#ef4444,#dc2626)",

//                     color: "#fff",

//                     border: "none",

//                     padding: window.innerWidth <= 768 ? "12px" : "14px 28px",

//                     borderRadius: "10px",

//                     cursor: "pointer",

//                     fontWeight: "700",

//                     fontSize: window.innerWidth <= 768 ? "14px" : "15px",
//                   }}
//                 >
//                   Request Return
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT */}

//         <div>
//           <div
//             style={{
//               background: "#fff",

//               borderRadius: "10px",

//               padding: window.innerWidth <= 768 ? "15px" : "25px",

//               boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
//             }}
//           >
//             <h2
//               style={{
//                 marginBottom: "20px",

//                 fontSize: window.innerWidth <= 768 ? "22px" : "30px",
//               }}
//             >
//               Price details
//             </h2>

//             <div
//               style={{
//                 display: "flex",

//                 justifyContent: "space-between",

//                 marginBottom: "15px",
//               }}
//             >
//               <span>Total amount</span>

//               <span>₹{order.price}</span>
//             </div>

//             <button
//               onClick={() => window.print()}
//               style={{
//                 width: "100%",

//                 background: "linear-gradient(to right,#2563eb,#1d4ed8)",

//                 color: "#fff",

//                 border: "none",

//                 padding: "14px",

//                 borderRadius: "10px",

//                 cursor: "pointer",

//                 fontWeight: "700",
//               }}
//             >
//               <FaDownload />
//               Download Invoice
//             </button>
//           </div>
//         </div>
//       </div>

//       <ToastContainer />
//     </div>
//   );
// };

// export default OrderDetails;

import React, { useState, useEffect } from "react";

import { useUser } from "@clerk/clerk-react";

import { useParams } from "react-router-dom";

import axios from "axios";

import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import {
  FaCheckCircle,
  FaTruck,
  FaDownload,
  FaStar,
  FaHome,
  FaUser,
  FaCommentDots,
  FaChevronRight,
} from "react-icons/fa";

const OrderDetails = () => {
  const { id } = useParams();

  const { user } = useUser();

  const [order, setOrder] = useState(null);

  const [reason, setReason] = useState("");

  const [image, setImage] = useState(null);

  const [rating, setRating] = useState(0);

  const deliveryAddress = "Home, Bihar, India";

  const paymentMethod = "UPI";

  const totalFees = 26;

  useEffect(() => {
    if (user) {
      fetchOrder();
    }
  }, [user]);

  const fetchOrder = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/orders/${user?.id}`);

      const foundOrder = res.data.find(
        (item) => String(item._id) === String(id),
      );

      setOrder(foundOrder);
    } catch (error) {
      console.log(error);
    }
  };

  if (!order) {
    return (
      <div
        style={{
          height: "100vh",

          display: "flex",

          justifyContent: "center",

          alignItems: "center",

          fontSize: "28px",

          fontWeight: "700",
        }}
      >
        Order Not Found
      </div>
    );
  }

  const listingPrice = order.price + 1881;

  const specialPrice = order.price;
  const finalAmount = specialPrice + totalFees;

  const orderDate = new Date(order.createdAt).toLocaleDateString();

  return (
    <div
      style={{
        padding: window.innerWidth <= 768 ? "75px 10px" : "110px 30px",

        background: "#f1f3f6",

        minHeight: "100vh",
      }}
    >
      <div
        style={{
          display: "grid",

          gridTemplateColumns: window.innerWidth <= 900 ? "1fr" : "2fr 1fr",

          gap: "20px",
        }}
      >
        {/* LEFT SIDE */}

        <div>
          <div
            style={{
              background: "#fff",

              borderRadius: "10px",

              overflow: "hidden",

              marginBottom: "20px",

              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            {/* PRODUCT */}

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                alignItems: "center",

                gap: "15px",

                padding: window.innerWidth <= 768 ? "12px" : "25px",

                borderBottom: "1px solid #eee",
              }}
            >
              <div style={{ flex: 1 }}>
                <h1
                  style={{
                    fontSize: window.innerWidth <= 768 ? "14px" : "20px",

                    marginBottom: "8px",

                    color: "#111827",
                  }}
                >
                  {order.title}
                </h1>

                <p
                  style={{
                    color: "#666",

                    marginBottom: "8px",

                    fontSize: window.innerWidth <= 768 ? "12px" : "16px",
                  }}
                >
                  Qty : {order.quantity}
                </p>

                <h2
                  style={{
                    fontSize: window.innerWidth <= 768 ? "16px" : "20px",

                    color: "#111827",
                  }}
                >
                  ₹{order.price.toFixed(2)}
                </h2>
              </div>

              <img
                src={order.image}
                alt=""
                style={{
                  width: window.innerWidth <= 768 ? "80px" : "140px",

                  height: window.innerWidth <= 768 ? "80px" : "140px",

                  objectFit: "contain",

                  background: "#f8fafc",

                  padding: "8px",

                  borderRadius: "10px",
                }}
              />
            </div>

            {/* TIMELINE */}

            <div
              style={{
                padding: window.innerWidth <= 768 ? "15px" : "30px",

                borderBottom: "1px solid #eee",
              }}
            >
              <div
                style={{
                  display: "flex",

                  gap: "12px",

                  marginBottom: "20px",
                }}
              >
                <FaCheckCircle
                  color="green"
                  size={window.innerWidth <= 768 ? 18 : 24}
                />

                <div>
                  <h3
                    style={{
                      marginBottom: "5px",

                      fontSize: window.innerWidth <= 768 ? "14px" : "18px",
                    }}
                  >
                    Order Confirmed
                  </h3>

                  <p
                    style={{
                      color: "#666",

                      fontSize: window.innerWidth <= 768 ? "12px" : "15px",
                    }}
                  >
                    {orderDate}
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: "flex",

                  gap: "12px",
                }}
              >
                <FaTruck
                  color="#2563eb"
                  size={window.innerWidth <= 768 ? 18 : 24}
                />

                <div>
                  <h3
                    style={{
                      marginBottom: "5px",

                      fontSize: window.innerWidth <= 768 ? "14px" : "18px",
                    }}
                  >
                    Out For Delivery
                  </h3>

                  <p
                    style={{
                      color: "#666",

                      fontSize: window.innerWidth <= 768 ? "12px" : "15px",
                    }}
                  >
                    Expected Today by 7 PM
                  </p>
                </div>
              </div>
            </div>

            {/* CHAT */}

            <div
              style={{
                padding: window.innerWidth <= 768 ? "15px" : "25px",

                borderBottom: "1px solid #eee",

                display: "flex",

                justifyContent: "center",

                alignItems: "center",

                gap: "10px",

                cursor: "pointer",

                fontWeight: "600",

                color: "#111827",

                fontSize: window.innerWidth <= 768 ? "14px" : "16px",
              }}
            >
              <FaCommentDots />
              Chat with us
            </div>

            {/* RATING */}

            <div
              style={{
                padding: window.innerWidth <= 768 ? "15px" : "25px",

                borderBottom: "1px solid #eee",
              }}
            >
              <h2
                style={{
                  marginBottom: "15px",

                  fontSize: window.innerWidth <= 768 ? "18px" : "20px",

                  color: "#111827",
                }}
              >
                Rate your experience
              </h2>

              <div
                style={{
                  background: "#f9fafb",

                  borderRadius: "10px",

                  padding: window.innerWidth <= 768 ? "15px" : "25px",
                }}
              >
                <p
                  style={{
                    marginBottom: "15px",

                    color: "#444",

                    fontSize: window.innerWidth <= 768 ? "14px" : "16px",
                  }}
                >
                  Rate the product
                </p>

                <div
                  style={{
                    display: "flex",

                    gap: window.innerWidth <= 768 ? "12px" : "20px",

                    fontSize: window.innerWidth <= 768 ? "18px" : "20px",
                  }}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      onClick={() => setRating(star)}
                      style={{
                        cursor: "pointer",

                        color: star <= rating ? "#f59e0b" : "#d1d5db",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* RETURN */}

            <div
              style={{
                padding: window.innerWidth <= 768 ? "15px" : "25px",
              }}
            >
              <h2
                style={{
                  marginBottom: "15px",

                  fontSize: window.innerWidth <= 768 ? "22px" : "28px",
                }}
              >
                Return Product
              </h2>

              <textarea
                placeholder="Describe your issue"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                style={{
                  width: "100%",

                  height: window.innerWidth <= 768 ? "100px" : "120px",

                  border: "1px solid #ddd",

                  borderRadius: "10px",

                  padding: "15px",

                  resize: "none",

                  outline: "none",

                  marginBottom: "15px",

                  fontSize: window.innerWidth <= 768 ? "13px" : "15px",
                }}
              />

              {image && (
                <img
                  src={URL.createObjectURL(image)}
                  alt=""
                  style={{
                    width: "120px",

                    height: "120px",

                    objectFit: "cover",

                    borderRadius: "10px",

                    marginBottom: "15px",

                    border: "1px solid #ddd",
                  }}
                />
              )}

              <div
                style={{
                  display: "flex",

                  flexDirection: window.innerWidth <= 768 ? "column" : "row",

                  gap: "15px",
                }}
              >
                <label
                  style={{
                    background: "linear-gradient(to right,#2563eb,#1d4ed8)",

                    color: "#fff",

                    padding: window.innerWidth <= 768 ? "12px" : "12px 22px",

                    borderRadius: "10px",

                    cursor: "pointer",

                    fontWeight: "600",

                    textAlign: "center",
                  }}
                >
                  Upload Product Image
                  <input
                    type="file"
                    hidden
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </label>

                <button
                  onClick={() => toast.success("Return Request Submitted")}
                  style={{
                    background: "linear-gradient(to right,#ef4444,#dc2626)",

                    color: "#fff",

                    border: "none",

                    padding: window.innerWidth <= 768 ? "12px" : "14px 28px",

                    borderRadius: "10px",

                    cursor: "pointer",

                    fontWeight: "700",

                    fontSize: window.innerWidth <= 768 ? "14px" : "15px",
                  }}
                >
                  Request Return
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div>
          {/* DELIVERY DETAILS */}

          <div
            style={{
              background: "#fff",

              borderRadius: "10px",

              padding: window.innerWidth <= 768 ? "15px" : "25px",

              marginBottom: "20px",

              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",

                fontSize: window.innerWidth <= 768 ? "22px" : "30px",
              }}
            >
              Delivery details
            </h2>

            <div
              style={{
                display: "flex",

                gap: "15px",

                marginBottom: "20px",
              }}
            >
              <FaHome size={22} />

              <div>
                <h3>{deliveryAddress}</h3>
              </div>
            </div>

            <div
              style={{
                display: "flex",

                gap: "15px",
              }}
            >
              <FaUser size={22} />

              <div>
                <h3>{user?.fullName}</h3>

                <p>{user?.primaryEmailAddress?.emailAddress}</p>
              </div>
            </div>
          </div>

          {/* RECENT ISSUES */}

          <div
            style={{
              background: "#fff",

              borderRadius: "10px",

              padding: window.innerWidth <= 768 ? "15px" : "25px",

              marginBottom: "20px",

              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                alignItems: "center",

                marginBottom: "20px",
              }}
            >
              <h2
                style={{
                  fontSize: window.innerWidth <= 768 ? "22px" : "30px",
                }}
              >
                Recent issues
              </h2>

              <span
                style={{
                  color: "#2563eb",

                  cursor: "pointer",
                }}
              >
                View All
              </span>
            </div>

            <div
              style={{
                background: "#f9fafb",

                padding: "20px",

                borderRadius: "10px",
              }}
            >
              <p
                style={{
                  marginBottom: "10px",

                  lineHeight: "30px",
                }}
              >
                I want to report a misconduct by the delivery executive
              </p>

              <div
                style={{
                  display: "flex",

                  justifyContent: "space-between",

                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    color: "green",

                    fontWeight: "600",
                  }}
                >
                  Resolved
                </span>

                <FaChevronRight />
              </div>
            </div>
          </div>

          {/* PRICE DETAILS */}

          <div
            style={{
              background: "#fff",

              borderRadius: "10px",

              padding: window.innerWidth <= 768 ? "15px" : "25px",

              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",

                fontSize: window.innerWidth <= 768 ? "22px" : "30px",
              }}
            >
              Price details
            </h2>

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                marginBottom: "15px",
              }}
            >
              <span>Listing price</span>

              <span
                style={{
                  textDecoration: "line-through",

                  color: "#777",
                }}
              >
                ₹{listingPrice}
              </span>
            </div>

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                marginBottom: "15px",
              }}
            >
              <span>Special price</span>

              <span>₹{specialPrice}</span>
            </div>

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                marginBottom: "15px",
              }}
            >
              <span>GST & Platform Charges</span>

              <span>₹{totalFees}</span>
            </div>

            <hr
              style={{
                margin: "20px 0",
              }}
            />

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                marginBottom: "15px",

                fontWeight: "700",

                fontSize: "18px",
              }}
            >
              <span>Total amount</span>

              <span>₹{finalAmount.toFixed(2)}</span>
            </div>

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                marginBottom: "15px",
              }}
            >
              <span>Paid By</span>

              <span>{paymentMethod}</span>
            </div>

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                marginBottom: "20px",
              }}
            >
              <span>Order Date</span>

              <span>{orderDate}</span>
            </div>

            <button
              onClick={() => window.print()}
              style={{
                width: "100%",

                background: "linear-gradient(to right,#2563eb,#1d4ed8)",

                color: "#fff",

                border: "none",

                padding: "14px",

                borderRadius: "10px",

                cursor: "pointer",

                fontWeight: "700",

                display: "flex",

                justifyContent: "center",

                alignItems: "center",

                gap: "10px",
              }}
            >
              <FaDownload />
              Download Invoice
            </button>
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default OrderDetails;
