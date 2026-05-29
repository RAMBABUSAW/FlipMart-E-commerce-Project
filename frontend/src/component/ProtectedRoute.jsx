// import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";

// import { useUser } from "@clerk/clerk-react";

// import { useEffect, useState } from "react";

// const ProtectedRoute = () => {
//   const { isSignedIn, isLoaded } = useUser();

//   const location = useLocation();
//   const navigate = useNavigate();

//   const [showOverlay, setShowOverlay] = useState(false);

//   // loading
//   if (!isLoaded) {
//     return <h2>Loading...</h2>;
//   }

//   // NOT LOGGED IN
//   if (!isSignedIn) {
//     // show popup after 2 sec
//     useEffect(() => {
//       const overlayTimer = setTimeout(() => {
//         setShowOverlay(true);
//       }, 2000);

//       // redirect after 5 sec
//       const redirectTimer = setTimeout(() => {
//         navigate("/sign-in");
//       }, 5000);

//       return () => {
//         clearTimeout(overlayTimer);

//         clearTimeout(redirectTimer);
//       };
//     }, []);

//     return (
//       <div
//         style={{
//           minHeight: "100vh",
//         }}
//       >
//         {/* SHOW ORIGINAL PAGE */}
//         <Outlet />

//         {/* OVERLAY */}
//         {showOverlay && (
//           <div
//             style={{
//               position: "fixed",

//               top: 0,
//               left: 0,

//               width: "100%",
//               height: "100vh",

//               background: "rgba(0,0,0,0.55)",

//               backdropFilter: "blur(12px)",

//               zIndex: 999999,

//               display: "flex",

//               justifyContent: "center",

//               alignItems: "center",

//               padding: "20px",

//               animation: "fadeOverlay 0.5s ease",
//             }}
//           >
//             {/* POPUP */}
//             <div
//               style={{
//                 width: window.innerWidth < 640 ? "100%" : "430px",

//                 background: "linear-gradient(145deg,#ffffff,#f3f4f6)",

//                 borderRadius: "30px",

//                 padding: window.innerWidth < 640 ? "32px 22px" : "42px",

//                 textAlign: "center",

//                 boxShadow: "0 30px 80px rgba(0,0,0,0.4)",

//                 animation: "popupShow 0.5s ease",
//               }}
//             >
//               {/* ICON */}
//               <div
//                 style={{
//                   fontSize: window.innerWidth < 640 ? "60px" : "76px",
//                 }}
//               >
//                 🔐
//               </div>

//               {/* TITLE */}
//               <h1
//                 style={{
//                   marginTop: "18px",

//                   fontSize: window.innerWidth < 640 ? "28px" : "40px",

//                   fontWeight: "800",

//                   color: "#111827",
//                 }}
//               >
//                 Please Login First
//               </h1>

//               {/* TEXT */}
//               <p
//                 style={{
//                   marginTop: "14px",

//                   color: "#6b7280",

//                   fontSize: window.innerWidth < 640 ? "15px" : "17px",

//                   lineHeight: "30px",
//                 }}
//               >
//                 Login to continue exploring products, orders, cart and premium
//                 shopping features.
//               </p>

//               {/* BAR */}
//               <div
//                 style={{
//                   marginTop: "28px",

//                   width: "100%",

//                   height: "10px",

//                   background: "#e5e7eb",

//                   borderRadius: "30px",

//                   overflow: "hidden",
//                 }}
//               >
//                 <div
//                   style={{
//                     width: "100%",

//                     height: "100%",

//                     background:
//                       "linear-gradient(to right,#2563eb,#7c3aed,#ec4899)",

//                     animation: "loadingBar 3s linear",
//                   }}
//                 ></div>
//               </div>

//               {/* SMALL TEXT */}
//               <p
//                 style={{
//                   marginTop: "16px",

//                   color: "#2563eb",

//                   fontWeight: "700",

//                   fontSize: "14px",
//                 }}
//               >
//                 Redirecting to login...
//               </p>
//             </div>

//             {/* ANIMATIONS */}
//             <style>
//               {`
//                 @keyframes popupShow {
//                   from {
//                     opacity: 0;
//                     transform: scale(0.8) translateY(40px);
//                   }

//                   to {
//                     opacity: 1;
//                     transform: scale(1) translateY(0);
//                   }
//                 }

//                 @keyframes fadeOverlay {
//                   from {
//                     opacity: 0;
//                   }

//                   to {
//                     opacity: 1;
//                   }
//                 }

//                 @keyframes loadingBar {
//                   from {
//                     width: 0%;
//                   }

//                   to {
//                     width: 100%;
//                   }
//                 }
//               `}
//             </style>
//           </div>
//         )}
//       </div>
//     );
//   }

//   return <Outlet />;
// };

// export default ProtectedRoute;

import { Outlet, useNavigate } from "react-router-dom";

import { useUser } from "@clerk/clerk-react";

import { useEffect, useState } from "react";

const ProtectedRoute = ({ children }) => {
  const { isSignedIn, isLoaded } = useUser();

  const navigate = useNavigate();

  const [showOverlay, setShowOverlay] = useState(false);

  // loading
  if (!isLoaded) {
    return <h2>Loading...</h2>;
  }

  // NOT LOGGED IN
  if (!isSignedIn) {
    useEffect(() => {
      // stop scrolling
      document.body.style.overflow = "hidden";

      document.documentElement.style.overflow = "hidden";

      //   window.scrollTo({
      //     top: 0,
      //     behavior: "smooth",
      //   });

      // show popup after 2 sec
      const overlayTimer = setTimeout(() => {
        setShowOverlay(true);
      }, 2000);

      // redirect after 5 sec
      const redirectTimer = setTimeout(() => {
        navigate("/sign-in");
      }, 5000);

      return () => {
        clearTimeout(overlayTimer);

        clearTimeout(redirectTimer);

        document.body.style.overflow = "";

        document.documentElement.style.overflow = "";
      };
    }, []);

    return (
      <>
        {/* ORIGINAL PAGE */}

        <div
          style={{
            position: "relative",
          }}
        >
          {children}
        </div>

        {/* OVERLAY */}
        {showOverlay && (
          <div
            style={{
              position: "fixed",

              top: 0,
              left: 0,

              width: "100%",
              height: "100vh",

              background: "rgba(0,0,0,0.55)",

              backdropFilter: "blur(12px)",

              zIndex: 999999,

              display: "flex",

              justifyContent: "center",

              alignItems: "center",

              padding: "20px",

              overflow: "hidden",

              animation: "fadeOverlay 0.5s ease",
            }}
          >
            {/* POPUP */}
            <div
              style={{
                width: window.innerWidth < 640 ? "100%" : "430px",

                background: "linear-gradient(145deg,#ffffff,#f3f4f6)",

                borderRadius: "30px",

                padding: window.innerWidth < 640 ? "32px 22px" : "42px",

                textAlign: "center",

                boxShadow: "0 30px 80px rgba(0,0,0,0.4)",

                animation: "popupShow 0.5s ease",
              }}
            >
              {/* ICON */}
              <div
                style={{
                  fontSize: window.innerWidth < 640 ? "60px" : "76px",
                }}
              >
                🔐
              </div>

              {/* TITLE */}
              <h1
                style={{
                  marginTop: "18px",

                  fontSize: window.innerWidth < 640 ? "28px" : "40px",

                  fontWeight: "800",

                  color: "#111827",
                }}
              >
                Please Login First
              </h1>

              {/* TEXT */}
              <p
                style={{
                  marginTop: "14px",

                  color: "#6b7280",

                  fontSize: window.innerWidth < 640 ? "15px" : "17px",

                  lineHeight: "30px",
                }}
              >
                Login to continue exploring products, orders, cart and premium
                shopping features.
              </p>

              {/* BAR */}
              <div
                style={{
                  marginTop: "28px",

                  width: "100%",

                  height: "10px",

                  background: "#e5e7eb",

                  borderRadius: "30px",

                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "100%",

                    height: "100%",

                    background:
                      "linear-gradient(to right,#2563eb,#7c3aed,#ec4899)",

                    animation: "loadingBar 3s linear",
                  }}
                ></div>
              </div>

              {/* SMALL TEXT */}
              <p
                style={{
                  marginTop: "16px",

                  color: "#2563eb",

                  fontWeight: "700",

                  fontSize: "14px",
                }}
              >
                Redirecting to login...
              </p>
            </div>

            {/* ANIMATIONS */}
            <style>
              {`
                                @keyframes popupShow {
                                from {
                                    opacity: 0;
                                    transform: scale(0.8) translateY(40px);
                                }

                                to {
                                    opacity: 1;
                                    transform: scale(1) translateY(0);
                                }
                                }

                                @keyframes fadeOverlay {
                                from {
                                    opacity: 0;
                                }

                                to {
                                    opacity: 1;
                                }
                                }

                                @keyframes loadingBar {
                                from {
                                    width: 0%;
                                }

                                to {
                                    width: 100%;
                                }
                                }
                            `}
            </style>
          </div>
        )}
      </>
    );
  }

  return children;
};

export default ProtectedRoute;
