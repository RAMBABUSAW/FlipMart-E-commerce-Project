import { Car } from "lucide-react";
import React, { useEffect } from "react";
import Carousel from "../component/Carousel";
import Category from "../component/Category";
import MidBanner from "../component/MidBanner";
import Features from "../component/Features";
import { getData } from "../context/DataContext";

const home = () => {
  const { data, fetchAllProducts } = getData();

  // ✅ API CALL EK HI JAGAH
  // useEffect(() => {
  //   fetchAllProducts();
  // }, []);

  return (
    <>
      <Carousel />
      <Category />
      <MidBanner />
      <Features />
    </>
  );
};

export default home;
