import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);

  // FILTER STATES
  const [categoryOnlyData, setCategoryOnlyData] = useState([]);
  const [brandOnlyData, setBrandOnlyData] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedBrand, setSelectedBrand] = useState("ALL");
  const [price, setPrice] = useState(5000);
  const [search, setSearch] = useState("");

  // UNIQUE DATA HELPER
  const getUniqueData = (arr, key) => {
    return ["ALL", ...new Set(arr.map((item) => item[key]))];
  };

  // 🔥 API CALL – ONLY ONCE (VERY IMPORTANT)
  const fetchAllProducts = async () => {
    const res = await axios.get("https://dummyjson.com/products?limit=190");
    const products = res.data.products;

    setData(products);
    setCategoryOnlyData(getUniqueData(products, "category"));
    setBrandOnlyData(getUniqueData(products, "brand"));
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);

  return (
    <DataContext.Provider
      value={{
        data,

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
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const getData = () => useContext(DataContext);
export default DataProvider;
