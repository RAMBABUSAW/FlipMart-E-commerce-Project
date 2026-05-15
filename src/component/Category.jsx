// import React, { useEffect } from "react";
// import { getData } from "../context/DataContext";

// const Category = () => {
//   const { data } = getData();
//   console.log("DATA:", data);

//   if (!data || data.length === 0) return null;

//   const getUniqueCategories = (data, property) => {
//     return [...new Set(data.map((item) => item[property]))];
//   };

//   const categoryonlyData = getUniqueCategories(data, "category");
//   console.log("CATEGORIES:", categoryonlyData);

//   return (
//     <div className="bg-[#101829] py-4 -mt-4">
//       <div className="max-w-7xl mx-auto flex gap-4 items-center justify-around py-7 px-4 flex-wrap">
//         {categoryonlyData.map((item, index) => (
//           <button
//             key={index}
//             className="uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1 rounded-md cursor-pointer"
//           >
//             {item}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Category;

import React, { useEffect } from "react";
import { getData } from "../context/DataContext";

const Category = () => {
  const { categoryOnlyData } = getData();

  return (
    <div className="bg-[#101829] py-4 -mt-4">
      <div className="max-w-7xl mx-auto flex gap-4 items-center justify-around py-7 px-4 flex-wrap">
        {categoryOnlyData?.map((item, index) => (
          <button
            key={index}
            className="uppercase bg-gradient-to-r from-red-500 to-purple-500
                       text-white px-3 py-1 rounded-md cursor-pointer"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Category;
