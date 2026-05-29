import React, { useEffect, useState } from "react";
import { getData } from "../context/DataContext";
import FilterSection from "../component/FilterSection";
import ProductCard from "../component/productCard";
import Pagination from "../component/Pagination";
import Lottie from "lottie-react";
import NotFoundAnimation from "../assets/not-found.json";

const PRODUCTS_PER_PAGE = 12;

const Products = () => {
  const { data, selectedCategory, selectedBrand, price, search } = getData();
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedBrand, price, search]);

  const filteredData = data.filter((product) => {
    const categoryMatch =
      selectedCategory === "ALL" || product.category === selectedCategory;

    const brandMatch =
      selectedBrand === "ALL" || product.brand === selectedBrand;

    const priceMatch = product.price <= price;

    const searchMatch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return categoryMatch && brandMatch && priceMatch && searchMatch;
  });

  useEffect(() => {
    const totalPages = Math.ceil(filteredData.length / PRODUCTS_PER_PAGE);
    if (currentPage > totalPages) setCurrentPage(1);
  }, [filteredData]);

  const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const end = start + PRODUCTS_PER_PAGE;
  const currentProducts = filteredData.slice(start, end);
  const totalPages = Math.ceil(filteredData.length / PRODUCTS_PER_PAGE);

  return (
    <div className="pt-12 md:pt-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6">
          <FilterSection />

          <div className="flex-1 w-full">
            {filteredData.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[400px]">
                <Lottie
                  animationData={NotFoundAnimation}
                  className="w-[300px]"
                  loop
                />
                <p className="text-red-600 font-semibold mt-4">
                  No products found
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4">
                  {currentProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <Pagination
                    totalPages={totalPages}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
