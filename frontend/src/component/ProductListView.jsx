import React from "react";

import { useNavigate } from "react-router-dom";

const ProductListView = ({ data }) => {
  const navigate = useNavigate();
  return (
    <div
      className="
      grid
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      gap-7"
    >
      {data?.map((item) => (
        <div
          key={item.id}
          onClick={() => navigate(`//products/${item.id}`)}
          className="
    bg-white
    rounded-2xl
    overflow-hidden
    shadow-md
    hover:shadow-2xl
    transition
    duration-300
    hover:-translate-y-1
    cursor-pointer"
        >
          {/* IMAGE */}

          <div
            className="
              bg-[#f9fafb]
              p-5"
          >
            <img
              src={item.thumbnail}
              alt=""
              className="
                h-56
                w-full
                object-contain
                hover:scale-105
                transition
                duration-300"
            />
          </div>

          {/* CONTENT */}

          <div
            className="
              p-5"
          >
            <h2
              className="
                text-lg
                font-bold
                text-[#111827]
                line-clamp-2"
            >
              {item.title}
            </h2>

            <p
              className="
                text-gray-500
                text-sm
                mt-2"
            >
              {item.brand}
            </p>

            {/* PRICE */}

            <div
              className="
                flex
                items-center
                gap-3
                mt-4"
            >
              <h3
                className="
                  text-2xl
                  font-bold
                  text-[#111827]"
              >
                ₹{item.price}
              </h3>

              <span
                className="
                  text-green-600
                  font-semibold
                  text-sm"
              >
                {item.discountPercentage}% OFF
              </span>
            </div>

            {/* BUTTON */}

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`//products/${item.id}`);
              }}
              className="
    mt-5
    w-full
    bg-gradient-to-r
    from-red-500
    to-purple-500
    text-white
    py-3
    rounded-xl
    font-semibold
    hover:opacity-90
    transition"
            >
              View Product
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListView;
