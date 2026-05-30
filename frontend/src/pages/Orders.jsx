import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;
import { useUser } from "@clerk/clerk-react";
import { FaSearch, FaStar, FaCheckCircle } from "react-icons/fa";

const Orders = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);

  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      // const res = await axios.get(`http://localhost:5000/orders/${user.id}`);
      const res = await axios.get(`${API_URL}/orders/${user.id}`);

      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredOrders = orders.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div
      style={{
        padding: "35px 20px 20px 20px",
        background: "#f1f3f6",
        minHeight: "100vh",
        maxWidth: "1600px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: window.innerWidth <= 900 ? "1fr" : "280px 1fr",
          gap: "20px",
          alignItems: "start",
        }}
      >
        {/* MOBILE FILTER BUTTON */}

        {window.innerWidth <= 900 && (
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              background: "#111827",
              color: "#fff",
              border: "none",
              padding: "10px 16px",
              borderRadius: "8px",
              marginBottom: "10px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              width: "fit-content",
            }}
          >
            ☰ Filters
          </button>
        )}

        {/* SIDEBAR */}

        <div
          style={{
            display:
              window.innerWidth <= 900
                ? showFilters
                  ? "block"
                  : "none"
                : "block",

            background: "#fff",

            padding: "18px",

            width: "100%",

            borderRadius: "10px",

            height: "fit-content",

            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h2
            style={{
              marginBottom: "20px",
              fontSize: "24px",
              color: "#111827",
            }}
          >
            Filters
          </h2>

          {/* ORDER STATUS */}

          <div
            style={{
              marginBottom: "25px",
            }}
          >
            <h3
              style={{
                marginBottom: "15px",
                fontSize: "16px",
                color: "#374151",
              }}
            >
              ORDER STATUS
            </h3>

            {["On the way", "Delivered", "Cancelled", "Returned"].map(
              (status) => (
                <div
                  key={status}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "12px",
                    color: "#444",
                    fontSize: "14px",
                  }}
                >
                  <input
                    type="checkbox"
                    onChange={() => {
                      if (window.innerWidth <= 900) {
                        setShowFilters(false);
                      }
                    }}
                  />

                  <span>{status}</span>
                </div>
              ),
            )}
          </div>

          {/* ORDER TIME */}

          <div>
            <h3
              style={{
                marginBottom: "15px",
                fontSize: "16px",
                color: "#374151",
              }}
            >
              ORDER TIME
            </h3>

            {["Last 30 days", "2026", "2025", "Older"].map((time) => (
              <div
                key={time}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "12px",
                  color: "#444",
                  fontSize: "14px",
                }}
              >
                <input
                  type="checkbox"
                  onChange={() => {
                    if (window.innerWidth <= 900) {
                      setShowFilters(false);
                    }
                  }}
                />

                <span>{time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SECTION */}

        <div>
          {/* SEARCH */}

          <div
            style={{
              display: "flex",

              flexDirection: window.innerWidth <= 768 ? "column" : "row",

              gap: "10px",

              marginBottom: "20px",
            }}
          >
            <div
              style={{
                flex: 1,

                minWidth: "220px",

                background: "#fff",

                borderRadius:
                  window.innerWidth <= 768 ? "10px" : "10px 0 0 10px",

                display: "flex",

                alignItems: "center",

                padding: "0 12px",

                boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
              }}
            >
              <FaSearch color="#2563eb" />

              <input
                type="text"
                placeholder="Search your orders here"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: "100%",
                  border: "none",
                  outline: "none",
                  padding: "14px",
                  fontSize: "14px",
                }}
              />
            </div>

            <button
              style={{
                background: "linear-gradient(to right,#2563eb,#1d4ed8)",

                color: "#fff",

                border: "none",

                padding: window.innerWidth <= 768 ? "12px" : "0 24px",

                borderRadius:
                  window.innerWidth <= 768 ? "10px" : "0 10px 10px 0",

                cursor: "pointer",

                fontWeight: "700",

                fontSize: "14px",

                width: window.innerWidth <= 768 ? "100%" : "auto",

                boxShadow: "0 2px 10px rgba(37,99,235,0.3)",
              }}
            >
              Search Orders
            </button>
          </div>

          {/* ORDER LIST */}

          {filteredOrders.length === 0 ? (
            <div
              style={{
                background: "#fff",
                padding: "30px",
                borderRadius: "12px",
                textAlign: "center",
              }}
            >
              <h2>No Orders Found</h2>
            </div>
          ) : (
            filteredOrders.map((item) => (
              <div
                key={item._id}
                // onClick={() => navigate(`/order/${order.id}`)}
                // onClick={() => navigate(`/order/${item._id}`)}
                // onClick={() =>navigate(`/order/${item._id}/${item.productId}`)}
                // onClick={() => navigate(`/order-details/${item._id}`)}
                onClick={() => navigate(`/order/${item._id}/${item.productId}`)}
                style={{
                  background: "#fff",

                  borderRadius: "10px",

                  marginBottom: "10px",

                  padding: window.innerWidth <= 768 ? "8px" : "12px",

                  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",

                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    display: "grid",

                    gridTemplateColumns:
                      window.innerWidth <= 768
                        ? "55px 1fr"
                        : "120px 1fr 140px 260px",

                    gap: window.innerWidth <= 768 ? "8px" : "12px",

                    alignItems: "center",
                  }}
                >
                  {/* IMAGE */}

                  <img
                    src={item.image}
                    alt=""
                    style={{
                      width: window.innerWidth <= 768 ? "45px" : "65px",

                      height: window.innerWidth <= 768 ? "45px" : "65px",

                      objectFit: "contain",

                      background: "#f8fafc",

                      padding: "5px",

                      borderRadius: "8px",
                    }}
                  />

                  {/* DETAILS */}

                  <div>
                    <h2
                      style={{
                        fontSize: window.innerWidth <= 768 ? "11px" : "16px",

                        color: "#111827",

                        marginBottom: "4px",

                        fontWeight: "600",
                      }}
                    >
                      {item.title}
                    </h2>

                    <p
                      style={{
                        color: "#666",

                        fontSize: window.innerWidth <= 768 ? "10px" : "14px",
                      }}
                    >
                      Qty : {item.quantity}
                    </p>

                    <h2
                      style={{
                        fontSize: window.innerWidth <= 768 ? "12px" : "16px",

                        color: "#111827",

                        marginTop: "3px",
                      }}
                    >
                      ₹{item.price}
                    </h2>

                    {/* STATUS */}

                    <div
                      style={{
                        display: "flex",

                        alignItems: "center",

                        gap: "5px",

                        marginTop: "4px",
                      }}
                    >
                      <FaCheckCircle
                        color="green"
                        size={window.innerWidth <= 768 ? 10 : 14}
                      />

                      <span
                        style={{
                          fontWeight: "600",

                          fontSize: window.innerWidth <= 768 ? "11px" : "14px",
                        }}
                      >
                        Delivered
                      </span>
                    </div>

                    <p
                      style={{
                        color: "#666",

                        fontSize: window.innerWidth <= 768 ? "9px" : "13px",

                        marginTop: "2px",
                      }}
                    >
                      Your item has been delivered
                    </p>

                    {/* REVIEW */}

                    <div
                      style={{
                        display: "flex",

                        alignItems: "center",

                        gap: "5px",

                        color: "#2563eb",

                        fontWeight: "600",

                        fontSize: window.innerWidth <= 768 ? "10px" : "13px",

                        marginTop: "4px",
                      }}
                    >
                      <FaStar />
                      Rate & Review Product
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
