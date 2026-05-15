import { useEffect } from "react";
import Slider from "react-slick";
import { getData } from "../context/DataContext";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./CarouselDots.css";
import { Cat } from "lucide-react";
import Category from "./Category";

/* =========================
   CUSTOM ARROWS (ADD HERE)
   ========================= */

const PrevArrow = ({ onClick }) => {
  return (
    <div
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2
                 bg-gradient-to-r from-red-500 to-purple-500
                 text-white w-10 h-10 rounded-full
                 flex items-center justify-center
                 cursor-pointer shadow-lg z-20
                 hover:scale-105 transition"
    >
      ❮
    </div>
  );
};

const NextArrow = ({ onClick }) => {
  return (
    <div
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2
                 bg-gradient-to-r from-red-500 to-purple-500
                 text-white w-10 h-10 rounded-full
                 flex items-center justify-center
                 cursor-pointer shadow-lg z-20
                 hover:scale-105 transition"
    >
      ❯
    </div>
  );
};

/* =========================
   CAROUSEL COMPONENT
   ========================= */

const Carousel = () => {
  const { data, fetchAllProducts } = getData();

  // // data sirf ek baar fetch hoga
  // useEffect(() => {
  //   if (!data || data.length === 0) {
  //     fetchAllProducts();
  //   }
  // }, []);

  if (!data || data.length === 0) return null;

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 500,
    pauseOnHover: false,

    // 🔽 ARROWS ENABLED
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  return (
    <div className="relative mb-0">
      <Slider {...settings}>
        {data.slice(0, 7).map((item) => (
          <div
            key={item.id}
            className="bg-gradient-to-r from-[#0fac29] via-[#302b63] to-[#24243e]"
          >
            <div className="flex gap-10 justify-center items-center h-[600px] px-4">
              {/* LEFT CONTENT */}
              <div className="space-y-6 max-w-[500px]">
                <h3 className="text-red-500 font-semibold text-sm">
                  Powering Your World with the Best in Electronics
                </h3>

                <h1 className="text-4xl font-bold uppercase text-white">
                  {item.title}
                </h1>

                <p className="line-clamp-3 text-gray-300">{item.description}</p>

                <button className="bg-gradient-to-r from-red-500 to-purple-500 text-white px-6 py-2 rounded-md">
                  Shop Now
                </button>
              </div>

              {/* RIGHT IMAGE */}
              <div className="relative flex items-center justify-center w-[400px] h-[400px]">
                <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-3xl"></div>

                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="relative z-10 w-[300px] h-[300px] object-contain"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://via.placeholder.com/300?text=No+Image";
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousel;
