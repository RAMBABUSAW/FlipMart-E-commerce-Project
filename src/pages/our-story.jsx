import React from "react";
import { Link } from "react-router-dom";
import FounderImg from "../assets/founder.jpg";

const OurStory = () => {
  return (
    <div className="pt-24 bg-gray-50 text-gray-800">
      {/* ================= HERO ================= */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Our <span className="text-red-500">S</span>
            <span className="text-blue-500">tory</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Flipmart was built to simplify online shopping — combining quality,
            fair pricing, and a smooth experience from discovery to delivery.
          </p>

          {/* CTA */}
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              to="/products"
              onClick={() => window.scrollTo(0, 0)}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-full shadow transition"
            >
              Start Shopping
            </Link>
            <Link
              to="/contact"
              onClick={() => window.scrollTo(0, 0)}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-full shadow transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* ================= STORY CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-12">
        {/* WHY WE STARTED */}
        <section className="bg-white rounded-2xl p-10 shadow-sm border">
          <h2 className="text-2xl font-bold mb-4">Why we started</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            We saw that many shoppers faced confusing choices, hidden charges,
            and inconsistent delivery. Flipmart was created with one goal —{" "}
            <span className="font-semibold">
              make shopping transparent, simple, and reliable for everyone.
            </span>
          </p>
          <p className="text-gray-700 leading-relaxed">
            From electronics and fashion to daily essentials, we focus on clean
            design, smart filters, honest pricing, and dependable service.
          </p>
        </section>

        {/* VALUES */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Customer First",
              desc: "Every decision we make is based on what benefits our customers the most.",
            },
            {
              title: "Quality & Value",
              desc: "Only reliable products, fair pricing, and clear product details.",
            },
            {
              title: "Fast & Trusted",
              desc: "Quick delivery, simple returns, and responsive customer support.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 shadow-sm border hover:shadow-md transition"
            >
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* WHAT YOU CAN EXPECT */}
        <section className="bg-white rounded-2xl p-10 shadow-sm border">
          <h2 className="text-2xl font-bold mb-4">What you can expect</h2>
          <ul className="space-y-3 text-gray-700">
            <li>
              ✔ Smooth browsing with category, brand, price & search filters
            </li>
            <li>
              ✔ Transparent pricing and easy-to-understand product details
            </li>
            <li>✔ Fast checkout, secure payments & dependable delivery</li>
            <li>✔ Friendly customer support whenever you need help</li>
          </ul>

          <div className="mt-6 flex gap-5 flex-wrap">
            <Link
              to="/products"
              onClick={() => window.scrollTo(0, 0)}
              className="text-red-500 font-semibold hover:underline"
            >
              Explore Products →
            </Link>
            <Link
              to="/contact"
              onClick={() => window.scrollTo(0, 0)}
              className="text-red-500 font-semibold hover:underline"
            >
              Need help? Contact us →
            </Link>
          </div>
        </section>

        {/* ================= FOUNDER ================= */}

        <div
          className="mt-14 bg-white rounded-2xl p-10 shadow-sm border text-center 
                transform transition-all duration-300 
                hover:-translate-y-3 hover:shadow-2xl 
                hover:border-red-400 hover:bg-red-50"
        >
          <div className="flex flex-col items-center">
            <img
              src={FounderImg}
              alt="Founder"
              className="w-28 h-28 rounded-full object-cover border shadow-sm 
             transition-transform duration-300 
             hover:scale-105"
            />

            <h3 className="mt-4 text-xl font-semibold text-gray-900">
              Rambabu Saw
            </h3>

            <p className="text-red-500 font-medium">
              Founder & Co-Founder, Flipmart
            </p>

            <p className="mt-3 max-w-xl text-gray-600 text-center font-bold">
              Flipmart was founded with a vision to make online shopping simple,
              affordable, and trustworthy for everyone. Every feature of the
              platform is designed with customers in mind — focusing on clarity,
              speed, and reliability.
            </p>
          </div>
        </div>
      </div>

      {/* ================= FOOTER STRIP ================= */}
      <div className="bg-gray-900 text-gray-300 text-center py-6">
        © {new Date().getFullYear()}{" "}
        <span className="text-red-500 font-bold">F</span>
        <span className="text-blue-500 font-bold">lipmart</span> — Built with
        trust, simplicity, and care.
      </div>
    </div>
  );
};

export default OurStory;
