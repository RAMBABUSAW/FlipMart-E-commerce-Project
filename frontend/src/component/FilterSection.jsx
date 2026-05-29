// import React, { useState } from "react";
// import { getData } from "../context/DataContext";

// const FilterSection = () => {
//   const [showFilter, setShowFilter] = useState(false);
//   const {
//     categoryOnlyData,
//     brandOnlyData,
//     selectedCategory,
//     setSelectedCategory,
//     selectedBrand,
//     setSelectedBrand,
//     price,
//     setPrice,
//     search,
//     setSearch,
//   } = getData();

//   return (
//     <div className="w-full lg:w-64">
//       {/* MOBILE FILTER BUTTON */}

//       <button
//         onClick={() => setShowFilter(!showFilter)}
//         className="
//   lg:hidden
//   flex
//   items-center
//   gap-2
//   bg-black
//   text-white
//   px-4
//   py-2
//   rounded-lg
//   mb-4"
//       >
//         ☰ Categories
//       </button>
//       <div
//         className={`
//     bg-gray-100
//     p-4
//     rounded-md
//     h-max
//     lg:block
//     ${showFilter ? "block" : "hidden"}
//   `}
//       ></div>
//       <div
//         className={`
//     ${showFilter ? "block" : "hidden"}
//     lg:block
//     bg-gray-100
//     p-4
//     rounded-md
//   `}
//       ></div>
//       {/* SEARCH */}
//       <input
//         type="text"
//         placeholder="Search..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="bg-white p-2 rounded-md border w-full"
//       />

//       {/* CATEGORY */}
//       <h1 className="mt-5 font-semibold text-lg">Category</h1>
//       <div className="flex flex-col gap-2 mt-2">
//         {categoryOnlyData.map((item, index) => (
//           <label key={index} className="flex gap-2 items-center">
//             <input
//               type="radio"
//               name="category"
//               checked={selectedCategory === item}
//               onChange={() => {
//                 setSelectedCategory(item);
//                 setShowFilter(false);
//               }}
//             />
//             {item}
//           </label>
//         ))}
//       </div>

//       {/* BRAND */}
//       <h1 className="mt-6 font-semibold text-lg">Brand</h1>
//       <select
//         className="mt-2 p-2 w-full border rounded-md"
//         value={selectedBrand}
//         onChange={(e) => {
//           setSelectedBrand(e.target.value);
//           setShowFilter(false);
//         }}
//       >
//         {brandOnlyData.map((item, index) => (
//           <option key={index} value={item}>
//             {item}
//           </option>
//         ))}
//       </select>

//       {/* PRICE */}
//       <h1 className="mt-6 font-semibold text-lg">Price Range</h1>
//       <p className="text-sm mt-1">₹0 - ₹{price}</p>

//       <input
//         type="range"
//         min="0"
//         max="5000"
//         value={price}
//         onChange={(e) => setPrice(Number(e.target.value))}
//         className="w-full mt-3 accent-red-600"
//       />

//       {/* RESET */}
//       <button
//         onClick={() => {
//           setSearch("");
//           setPrice(5000);
//           setSelectedBrand("ALL");
//           setShowFilter(false);
//         }}
//         className="mt-6 bg-red-500 text-white px-4 py-2 rounded-md w-full"
//       >
//         Reset Filters
//       </button>
//     </div>
//   );
// };

// export default FilterSection;

import React, { useState } from "react";
import { getData } from "../context/DataContext";

const FilterSection = () => {
  const {
    categoryOnlyData,
    brandOnlyData,
    selectedCategory,
    setSelectedCategory,
    selectedBrand,
    setSelectedBrand,
    price,
    setPrice,
    search,
    setSearch,
  } = getData();

  const [showFilter, setShowFilter] = useState(false);

  return (
    <>
      {/* MOBILE FILTER BUTTON */}

      <button
        onClick={() => setShowFilter(!showFilter)}
        className="
  lg:hidden
  mb-4
  bg-black
  text-white
  px-5
  py-3
  rounded-xl
  flex
  items-center
  gap-2
  font-semibold
  w-fit
"
      >
        ☰ Categories
      </button>

      {/* FILTER SECTION */}

      <div
        className={`
          ${showFilter ? "block" : "hidden"}
          lg:block
          bg-gray-100
          p-4
          rounded-md
          h-max
          w-full
          lg:w-64
        `}
      >
        {/* SEARCH */}

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-white p-2 rounded-md border w-full"
        />

        {/* CATEGORY */}

        <h1 className="mt-5 font-semibold text-lg">Category</h1>

        <div className="flex flex-col gap-2 mt-2">
          {categoryOnlyData.map((item, index) => (
            <label key={index} className="flex gap-2 items-center">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === item}
                onChange={() => {
                  setSelectedCategory(item);

                  // AUTO CLOSE AFTER SELECT (MOBILE)

                  if (window.innerWidth < 1024) {
                    setShowFilter(false);
                  }
                }}
              />

              {item}
            </label>
          ))}
        </div>

        {/* BRAND */}

        <h1 className="mt-6 font-semibold text-lg">Brand</h1>

        <select
          className="mt-2 p-2 w-full border rounded-md"
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
        >
          {brandOnlyData.map((item, index) => (
            <option key={index} value={item}>
              {item}
            </option>
          ))}
        </select>

        {/* PRICE */}

        <h1 className="mt-6 font-semibold text-lg">Price Range</h1>

        <p className="text-sm mt-1">₹0 - ₹{price}</p>

        <input
          type="range"
          min="0"
          max="5000"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full mt-3 accent-red-600"
        />

        {/* RESET */}

        <button
          onClick={() => {
            setSearch("");
            setPrice(5000);
            setSelectedBrand("ALL");
            setSelectedCategory("ALL");
          }}
          className="
            mt-6
            bg-red-500
            text-white
            px-4
            py-2
            rounded-md
            w-full
          "
        >
          Reset Filters
        </button>
      </div>
    </>
  );
};

export default FilterSection;
