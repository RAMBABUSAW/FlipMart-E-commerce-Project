import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import { FaSearch, FaStar, FaCheckCircle } from "react-icons/fa";

const Orders = () => {
  const navigate = useNavigate();

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const [search, setSearch] = useState("");

  const filteredOrders = orders.filter((order) =>
    order.products.some((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    ),
  );

  return (
    <div
      style={{
        padding: "110px 20px",

        background: "#f1f3f6",

        minHeight: "100vh",
      }}
    >
      <div
        style={{
          display: "grid",

          gridTemplateColumns: "280px 1fr",

          gap: "20px",
        }}
      >
        {/* SIDEBAR */}

        <div
          style={{
            background: "#fff",

            padding: "20px",

            borderRadius: "10px",

            height: "fit-content",

            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h2
            style={{
              marginBottom: "25px",

              fontSize: "28px",

              color: "#111827",
            }}
          >
            Filters
          </h2>

          {/* ORDER STATUS */}

          <div
            style={{
              marginBottom: "35px",
            }}
          >
            <h3
              style={{
                marginBottom: "18px",

                fontSize: "18px",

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

                    marginBottom: "15px",

                    color: "#444",
                  }}
                >
                  <input type="checkbox" />

                  <span>{status}</span>
                </div>
              ),
            )}
          </div>

          {/* ORDER TIME */}

          <div>
            <h3
              style={{
                marginBottom: "18px",

                fontSize: "18px",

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

                  marginBottom: "15px",

                  color: "#444",
                }}
              >
                <input type="checkbox" />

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

              marginBottom: "25px",
            }}
          >
            <div
              style={{
                flex: 1,

                background: "#fff",

                borderRadius: "10px 0 0 10px",

                display: "flex",

                alignItems: "center",

                padding: "0 15px",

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

                  padding: "16px",

                  fontSize: "15px",
                }}
              />
            </div>

            <button
              style={{
                background: "linear-gradient(to right,#2563eb,#1d4ed8)",

                color: "#fff",

                border: "none",

                padding: "0 30px",

                borderRadius: "0 10px 10px 0",

                cursor: "pointer",

                fontWeight: "700",

                fontSize: "15px",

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

                padding: "40px",

                borderRadius: "12px",

                textAlign: "center",
              }}
            >
              <h2>No Orders Found</h2>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                style={{
                  background: "#fff",

                  borderRadius: "10px",

                  marginBottom: "18px",

                  padding: "25px",

                  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                }}
              >
                {order.products.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => navigate(`/order/${order.id}`)}
                    style={{
                      display: "grid",

                      gridTemplateColumns: "120px 1fr 140px 260px",

                      gap: "20px",

                      alignItems: "center",

                      cursor: "pointer",

                      padding: "10px 0",

                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {/* IMAGE */}

                    <img
                      src={item.image}
                      alt=""
                      style={{
                        width: "90px",

                        height: "90px",

                        objectFit: "contain",

                        background: "#f8fafc",

                        padding: "8px",

                        borderRadius: "10px",
                      }}
                    />

                    {/* PRODUCT */}

                    <div>
                      <h2
                        style={{
                          fontSize: "22px",

                          color: "#111827",

                          marginBottom: "10px",

                          fontWeight: "600",
                        }}
                      >
                        {item.name}
                      </h2>

                      <p
                        style={{
                          color: "#666",

                          fontSize: "15px",
                        }}
                      >
                        Qty :{item.quantity}
                      </p>
                    </div>

                    {/* PRICE */}

                    <div>
                      <h2
                        style={{
                          fontSize: "24px",

                          color: "#111827",
                        }}
                      >
                        ₹{item.price}
                      </h2>
                    </div>

                    {/* STATUS */}

                    <div>
                      <div
                        style={{
                          display: "flex",

                          alignItems: "center",

                          gap: "10px",

                          marginBottom: "10px",
                        }}
                      >
                        <FaCheckCircle color="green" />

                        <span
                          style={{
                            fontWeight: "600",

                            fontSize: "18px",
                          }}
                        >
                          Delivered
                        </span>
                      </div>

                      <p
                        style={{
                          color: "#666",

                          fontSize: "14px",

                          marginBottom: "15px",
                        }}
                      >
                        Your item has been delivered
                      </p>

                      <div
                        style={{
                          display: "flex",

                          alignItems: "center",

                          gap: "8px",

                          color: "#2563eb",

                          fontWeight: "600",

                          fontSize: "15px",
                        }}
                      >
                        <FaStar />
                        Rate & Review Product
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
