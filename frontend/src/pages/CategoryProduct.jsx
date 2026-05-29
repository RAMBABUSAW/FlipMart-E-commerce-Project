import axios from "axios";

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useParams } from "react-router-dom";

import ProductListView from "../component/ProductListView";

const CategoryProduct = () => {
  const [searchData, setSearchData] = useState([]);
  const params = useParams();

  const category = params.category;

  const navigate = useNavigate();

  const getFilterData = async () => {
    try {
      const res = await axios.get(
        `https://dummyjson.com/products/category/${category}`,
      );

      const data = res.data.products;

      setSearchData(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFilterData();
  }, [category]);

  return (
    <div
      className="
      min-h-screen
      bg-[#f5f5f5]
      pt-12
      px-5"
    >
      <div
        className="
  flex
  justify-start
  -mt-6
  mb-8"
      >
        <button
          onClick={() => navigate(-1)}
          className="
    flex
    items-center
    gap-2
    bg-black
    text-white
    px-6
    py-3
    rounded-full
    font-semibold
    shadow-md
    hover:bg-gradient-to-r
    hover:from-red-500
    hover:to-purple-500
    hover:shadow-xl
    transition-all
    duration-300"
        >
          ← Back
        </button>
      </div>
      {/* HEADING */}

      <div
        className="
        mb-8"
      >
        <h1
          className="
          text-4xl
          font-bold
          uppercase
          text-[#111827]"
        >
          {category}
        </h1>

        <p
          className="
          text-gray-500
          mt-2"
        >
          Explore best products in {category}
        </p>
      </div>

      {/* PRODUCTS */}

      {searchData.length > 0 ? (
        <ProductListView data={searchData} />
      ) : (
        <div
          className="
            flex
            justify-center
            items-center
            h-[50vh]"
        >
          <h1
            className="
              text-3xl
              font-bold"
          >
            No Products Found
          </h1>
        </div>
      )}
    </div>
  );
};

export default CategoryProduct;
