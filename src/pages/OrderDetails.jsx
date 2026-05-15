import React, { useState } from "react";

import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { ToastContainer } from "react-toastify";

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

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const order = orders.find((item) => item.id.toString() === id);

  const [reason, setReason] = useState("");

  const [image, setImage] = useState(null);
  const [rating, setRating] = useState(0);

  if (!order) {
    return <h1>Order Not Found</h1>;
  }

  return (
    <div
      style={{
        padding: "110px 30px",

        background: "#f1f3f6",

        minHeight: "100vh",
      }}
    >
      <div
        style={{
          display: "grid",

          gridTemplateColumns: "2fr 1fr",

          gap: "20px",
        }}
      >
        {/* LEFT */}

        <div>
          {order.products.map((item) => (
            <div
              key={item.id}
              style={{
                background: "#fff",

                borderRadius: "10px",

                overflow: "hidden",

                marginBottom: "20px",

                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
              }}
            >
              {/* TOP PRODUCT */}

              <div
                style={{
                  display: "flex",

                  justifyContent: "space-between",

                  alignItems: "center",

                  padding: "25px",

                  borderBottom: "1px solid #eee",
                }}
              >
                <div>
                  <h1
                    style={{
                      fontSize: "20px",

                      marginBottom: "10px",

                      color: "#111827",
                    }}
                  >
                    {item.name}
                  </h1>

                  <p
                    style={{
                      color: "#666",

                      marginBottom: "10px",
                    }}
                  >
                    Qty :{item.quantity}
                  </p>

                  <h2
                    style={{
                      fontSize: "20px",

                      color: "#111827",
                    }}
                  >
                    ₹{item.price}
                  </h2>
                </div>

                <img
                  src={item.image}
                  alt=""
                  style={{
                    width: "140px",

                    height: "140px",

                    objectFit: "contain",

                    background: "#f8fafc",

                    padding: "10px",

                    borderRadius: "10px",
                  }}
                />
              </div>

              {/* TIMELINE */}

              <div
                style={{
                  padding: "30px",

                  borderBottom: "1px solid #eee",
                }}
              >
                <div
                  style={{
                    display: "flex",

                    gap: "15px",

                    marginBottom: "30px",
                  }}
                >
                  <FaCheckCircle color="green" size={24} />

                  <div>
                    <h3
                      style={{
                        marginBottom: "5px",
                      }}
                    >
                      Order Confirmed
                    </h3>

                    <p
                      style={{
                        color: "#666",
                      }}
                    >
                      {order.orderDate}
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",

                    gap: "15px",
                  }}
                >
                  <FaTruck color="#2563eb" size={24} />

                  <div>
                    <h3
                      style={{
                        marginBottom: "5px",
                      }}
                    >
                      Out For Delivery
                    </h3>

                    <p
                      style={{
                        color: "#666",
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
                  padding: "25px",

                  borderBottom: "1px solid #eee",

                  display: "flex",

                  justifyContent: "center",

                  alignItems: "center",

                  gap: "12px",

                  cursor: "pointer",

                  fontWeight: "600",

                  color: "#111827",
                }}
              >
                <FaCommentDots />
                Chat with us
              </div>

              {/* RATING */}

              <div
                style={{
                  padding: "25px",

                  borderBottom: "1px solid #eee",
                }}
              >
                <h2
                  style={{
                    marginBottom: "20px",

                    fontSize: "20px",

                    color: "#111827",
                  }}
                >
                  Rate your experience
                </h2>

                <div
                  style={{
                    background: "#f9fafb",

                    borderRadius: "10px",

                    padding: "25px",
                  }}
                >
                  <p
                    style={{
                      marginBottom: "20px",

                      color: "#444",
                    }}
                  >
                    Rate the product
                  </p>

                  <div
                    style={{
                      display: "flex",

                      gap: "20px",

                      fontSize: "20px",

                      color: "#f59e0b",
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
                  padding: "25px",

                  borderBottom: "1px solid #eee",
                }}
              >
                <h2
                  style={{
                    marginBottom: "20px",

                    fontSize: "28px",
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

                    height: "120px",

                    border: "1px solid #ddd",

                    borderRadius: "10px",

                    padding: "15px",

                    resize: "none",

                    outline: "none",

                    marginBottom: "20px",
                  }}
                />

                <label
                  style={{
                    display: "inline-block",

                    marginTop: "15px",
                    marginRight: "20px",

                    background: "linear-gradient(to right,#2563eb,#1d4ed8)",

                    color: "#fff",

                    padding: "12px 22px",

                    borderRadius: "10px",

                    cursor: "pointer",

                    fontWeight: "600",
                  }}
                >
                  Upload Product Image
                  <input
                    type="file"
                    hidden
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </label>

                {image && (
                  <img
                    src={URL.createObjectURL(image)}
                    alt=""
                    style={{
                      width: "180px",

                      marginTop: "20px",

                      borderRadius: "10px",
                    }}
                  />
                )}

                <button
                  onClick={() => toast.success("Return Request Submitted")}
                  style={{
                    marginTop: "20px",

                    background: "linear-gradient(to right,#ef4444,#dc2626)",

                    color: "#fff",

                    border: "none",

                    padding: "14px 28px",

                    borderRadius: "10px",

                    cursor: "pointer",

                    fontWeight: "700",

                    fontSize: "15px",
                  }}
                >
                  Request Return
                </button>
              </div>

              {/* RECENT ISSUES */}

              <div
                style={{
                  padding: "25px",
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
                      fontSize: "28px",
                    }}
                  >
                    Recent issues
                  </h2>

                  <span
                    style={{
                      color: "#2563eb",

                      fontWeight: "600",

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

                    display: "flex",

                    justifyContent: "space-between",

                    alignItems: "center",
                  }}
                >
                  <div>
                    <h3
                      style={{
                        marginBottom: "10px",
                      }}
                    >
                      I want to report a misconduct by the delivery executive
                    </h3>

                    <p
                      style={{
                        color: "green",

                        fontWeight: "600",
                      }}
                    >
                      Resolved
                    </p>
                  </div>

                  <FaChevronRight />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT */}

        <div>
          {/* DELIVERY DETAILS */}

          <div
            style={{
              background: "#fff",

              borderRadius: "10px",

              padding: "25px",

              marginBottom: "20px",

              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <h2
              style={{
                marginBottom: "25px",

                fontSize: "30px",
              }}
            >
              Delivery details
            </h2>

            <div
              style={{
                background: "#f9fafb",

                borderRadius: "10px",

                padding: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",

                  gap: "15px",

                  marginBottom: "20px",
                }}
              >
                <FaHome size={20} />

                <div>
                  <h3
                    style={{
                      marginBottom: "8px",
                    }}
                  >
                    Home
                  </h3>

                  <p
                    style={{
                      color: "#666",

                      fontSize: "15px",
                    }}
                  >
                    {order.address}
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: "flex",

                  gap: "15px",
                }}
              >
                <FaUser size={20} />

                <div>
                  <h3
                    style={{
                      marginBottom: "8px",
                    }}
                  >
                    Rambabu Saw
                  </h3>

                  <p
                    style={{
                      color: "#666",

                      fontSize: "15px",
                    }}
                  >
                    8409990445
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* PRICE DETAILS */}

          <div
            style={{
              background: "#fff",

              borderRadius: "10px",

              padding: "25px",

              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <h2
              style={{
                marginBottom: "25px",

                fontSize: "30px",
              }}
            >
              Price details
            </h2>

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                marginBottom: "18px",
              }}
            >
              <span>Listing price</span>

              <span
                style={{
                  textDecoration: "line-through",

                  color: "#666",
                }}
              >
                ₹1999
              </span>
            </div>

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                marginBottom: "18px",
              }}
            >
              <span>Special price</span>

              <span>₹{order.totalPrice}</span>
            </div>

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                marginBottom: "25px",
              }}
            >
              <span>Total fees</span>

              <span>₹26</span>
            </div>

            <hr
              style={{
                marginBottom: "25px",
              }}
            />

            <div
              style={{
                display: "flex",

                justifyContent: "space-between",

                marginBottom: "25px",

                fontWeight: "700",

                fontSize: "22px",
              }}
            >
              <span>Total amount</span>

              <span>₹{order.totalPrice}</span>
            </div>

            <div
              style={{
                background: "#f9fafb",

                borderRadius: "10px",

                padding: "15px",

                marginBottom: "25px",

                display: "flex",

                justifyContent: "space-between",
              }}
            >
              <span>Paid By</span>

              <span>{order.paymentStatus}</span>
            </div>

            {/* INVOICE */}

            <button
              onClick={() => window.print()}
              style={{
                width: "100%",

                background: "linear-gradient(to right,#2563eb,#1d4ed8)",

                color: "#fff",

                border: "none",

                padding: "16px",

                borderRadius: "10px",

                cursor: "pointer",

                fontWeight: "700",

                fontSize: "16px",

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
