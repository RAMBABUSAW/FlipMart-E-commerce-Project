// import React from "react";

// const Pagination = ({ totalPages, currentPage, setCurrentPage }) => {
//   if (totalPages <= 1) return null;

//   const pagesPerGroup = 4;

//   const currentGroup = Math.ceil(currentPage / pagesPerGroup);

//   const startPage = (currentGroup - 1) * pagesPerGroup + 1;
//   const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages);

//   const pageNumbers = [];
//   for (let i = startPage; i <= endPage; i++) {
//     pageNumbers.push(i);
//   }

//   const hasPrevGroup = startPage > 1;
//   const hasNextGroup = endPage < totalPages;

//   return (
//     <div className="flex justify-center items-center gap-2 mt-10">
//       {/* PREV BUTTON */}
//       <button
//         disabled={!hasPrevGroup}
//         onClick={() => setCurrentPage(startPage - 1)}
//         className={`px-4 py-1 mr-7 rounded-md text-sm
//           ${
//             hasPrevGroup
//               ? "bg-red-500 text-white hover:bg-red-600"
//               : "bg-gray-200 text-gray-400 cursor-not-allowed"
//           }`}
//       >
//         ← Prev
//       </button>

//       {/* PAGE NUMBERS */}
//       {pageNumbers.map((page) => (
//         <button
//           key={page}
//           onClick={() => setCurrentPage(page)}
//           className={`px-3 py-1 rounded-md border text-sm
//             ${
//               currentPage === page
//                 ? "bg-red-500 text-white"
//                 : "bg-white text-gray-700 hover:bg-gray-100"
//             }`}
//         >
//           {page}
//         </button>
//       ))}

//       {/* DOTS */}
//       {hasNextGroup && <span className="px-2 text-gray-500">...</span>}

//       {/* NEXT BUTTON */}
//       {hasNextGroup && (
//         <button
//           onClick={() => setCurrentPage(endPage + 1)}
//           className="px-4 py-1 rounded-md text-sm
//                      bg-red-500 text-white hover:bg-red-600"
//         >
//           Next →
//         </button>
//       )}
//     </div>
//   );
// };

// export default Pagination;

import React, { useRef } from "react";

const Pagination = ({ totalPages, currentPage, setCurrentPage }) => {
  if (totalPages <= 1) return null;

  const maxVisible = 3; // 👉 1 2 3 ke baad ...
  const containerRef = useRef(null);

  // 🔹 swipe support
  const handleTouchStart = (e) => {
    containerRef.current.startX = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = containerRef.current.startX - endX;

    if (diff > 50 && currentPage < totalPages) {
      setCurrentPage(currentPage + 1); // swipe left → next
    } else if (diff < -50 && currentPage > 1) {
      setCurrentPage(currentPage - 1); // swipe right → prev
    }
  };

  // 🔹 page range logic
  let start = Math.max(1, currentPage - 1);
  let end = Math.min(totalPages, start + maxVisible - 1);

  if (end - start < maxVisible - 1) {
    start = Math.max(1, end - maxVisible + 1);
  }

  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="flex justify-center items-center gap-4 mt-10 mb-10 select-none"
    >
      {/* PREV */}
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
        className={`px-4 py-1 rounded-md text-sm mr-4
          ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-red-500 text-white hover:bg-red-600"
          }`}
      >
        ← Prev
      </button>

      {/* FIRST PAGE */}
      {start > 1 && (
        <>
          <button
            onClick={() => setCurrentPage(1)}
            className="px-3 py-1 rounded-md border text-sm bg-white hover:bg-gray-100"
          >
            1
          </button>
          <span className="px-1 text-gray-500">...</span>
        </>
      )}

      {/* MIDDLE PAGES */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`px-3 py-1 rounded-md border text-sm
            ${
              currentPage === page
                ? "bg-red-500 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
        >
          {page}
        </button>
      ))}

      {/* LAST PAGE */}
      {end < totalPages && (
        <>
          <span className="px-1 text-gray-500">...</span>
          <button
            onClick={() => setCurrentPage(totalPages)}
            className="px-3 py-1 rounded-md border text-sm bg-white hover:bg-gray-100"
          >
            {totalPages}
          </button>
        </>
      )}

      {/* NEXT */}
      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
        className={`px-4 py-1 rounded-md text-sm ml-4
          ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-red-500 text-white hover:bg-red-600"
          }`}
      >
        Next →
      </button>
    </div>
  );
};

export default Pagination;
