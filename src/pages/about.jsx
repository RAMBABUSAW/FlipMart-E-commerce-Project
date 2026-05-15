import React from "react";
import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import AboutImage from "../assets/about.jpg";
import AboutLottie from "../assets/about-animation.json";

const About = () => {
  return (
    <div className="pt-24 bg-gray-50">
      {/* NAVBAR BOTTOM SHADOW CURVE */}
      <div className="relative">
        <div className="h-6 bg-white"></div>
        <div className="absolute inset-x-0 bottom-0 h-6 rounded-b-full shadow-md"></div>
      </div>

      {/* 🔹 HERO SECTION */}
      <div className="bg-white shadow-md py-14">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About <span className="text-red-500">F</span>
            <span className="text-blue-500">lipmart</span>
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Welcome to Flipmart — your trusted destination for high-quality
            products, unbeatable deals, and a seamless online shopping
            experience. We are committed to delivering value, reliability, and
            customer satisfaction in every order.
          </p>

          {/* 🔹 LOTTIE ANIMATION */}
          <div className="flex justify-center mt-8">
            <div className="w-[500px]">
              <Lottie animationData={AboutLottie} loop />
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 WHY CHOOSE US */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-10">
            Why Choose <span className="text-red-500">F</span>
            <span className="text-blue-500">lipmart</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-red-500 mb-2">
                Best Prices
              </h3>
              <p className="text-gray-600">
                We provide competitive pricing with no compromise on product
                quality.
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-red-500 mb-2">
                Fast Delivery
              </h3>
              <p className="text-gray-600">
                Quick and reliable delivery services across multiple locations.
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-red-500 mb-2">
                Easy Returns
              </h3>
              <p className="text-gray-600">
                Simple return policies and dedicated customer support.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 MISSION & VISION */}
      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-red-50 p-6 rounded-xl shadow-md">
          <h3 className="text-2xl font-semibold text-red-600 mb-3">
            Our Mission
          </h3>
          <p className="text-gray-700">
            To create a trusted e-commerce platform where customers enjoy
            quality products, fair pricing, and a seamless shopping experience.
          </p>
        </div>

        <div className="bg-red-50 p-6 rounded-xl shadow-md">
          <h3 className="text-2xl font-semibold text-red-600 mb-3">
            Our Vision
          </h3>
          <p className="text-gray-700">
            To become a leading online marketplace that is loved for its
            simplicity, reliability, and customer-first approach.
          </p>
        </div>
      </div>

      {/* 🔹 SHOP BUTTON AFTER VISION */}
      <div className="flex justify-center mb-16">
        <Link
          to="/products"
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-10 py-3 rounded-full shadow-md transition"
        >
          Start Shopping
        </Link>
      </div>

      {/* 🔹 OUR STORY (UPDATED WITH ARROW + CLICK BUTTON) */}
      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* TEXT */}
        <div>
          {/* TITLE + BUTTON ROW */}
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl font-bold text-gray-800">Our Story</h2>

            {/* 👉 ARROW + CLICK BUTTON (ADDED HERE) */}
            <Link
              to="/our-story"
              onClick={() => window.scrollTo(0, 0)}
              className="group flex items-center gap-2 px-6 py-2 rounded-full border border-black text-black 
                         hover:bg-black hover:text-white transition-all duration-300"
            >
              <span className="text-lg">→</span>
              <span className="font-medium">Click</span>
            </Link>
          </div>

          <p className="text-gray-600 mb-4 font-semibold">
            Flipmart was built with a simple vision — to make online shopping
            easy, fast, and reliable. From electronics to fashion and daily
            essentials, we bring top-quality products directly to your home.
          </p>
          <p className="text-gray-600 font-semibold">
            We focus on transparency, affordability, and customer satisfaction.
            Every feature of Flipmart is designed keeping you in mind.
          </p>
        </div>

        {/* IMAGE */}
        <div className="flex justify-center">
          <img
            src={AboutImage}
            alt="About Flipmart"
            className="rounded-xl shadow-lg w-full max-w-md"
          />
        </div>
      </div>

      {/* 🔹 FOOTER NOTE */}
      <div className="bg-gray-900 text-gray-300 text-center py-6">
        © {new Date().getFullYear()} <span className="text-red-500">F</span>
        <span className="text-blue-500">lipmart</span> – All Rights Reserved.
      </div>
    </div>
  );
};

export default About;
