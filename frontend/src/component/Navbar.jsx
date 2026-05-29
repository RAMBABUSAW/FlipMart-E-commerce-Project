import { MapPinIcon } from "lucide-react";
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { HiMenuAlt3 } from "react-icons/hi";

import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { CgClose } from "react-icons/cg";
import { Link, NavLink } from "react-router-dom";
import {
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/clerk-react";

const Navbar = ({ location, getLocation, openDropdown, setOpenDropdown }) => {
  const { cartCount } = useCart();
  const [mobileMenu, setMobileMenu] = useState(false); // ✅ YAHI ADD KIYA HAI

  return (
    <div className="bg-white py-3 shadow-2xl">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-2 md:px-4">
        {/* LOGO + LOCATION */}
        <div className="flex gap-3 md:gap-7 items-center">
          {/* Logo */}
          <Link to="/">
            <h1 className="text-2xl md:text-3xl font-bold text-blue-600">
              <span className="text-red-500 font font-serif">F</span>lipmart
            </h1>
          </Link>

          {/* LOCATION */}
          <div className="relative">
            <div
              className="flex items-center gap-1 cursor-pointer text-gray-800"
              onClick={() => setOpenDropdown(true)}
            >
              <MapPinIcon className="text-red-500" />

              <span className="font-semibold leading-4 text-xs md:text-sm">
                {location ? (
                  <>
                    <p>{location.country}</p>
                    <p>{location.state}</p>
                  </>
                ) : (
                  "Add Address"
                )}
              </span>

              <FaCaretDown className="mt-1" />
            </div>

            {openDropdown && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-3
                           bg-white shadow-2xl rounded-xl p-4 w-[250px]
                           border border-gray-200 z-50"
              >
                <div className="flex justify-between items-center mb-3">
                  <h1 className="font-semibold text-lg">Change Location</h1>

                  <span
                    className="cursor-pointer"
                    onClick={() => setOpenDropdown(false)}
                  >
                    <CgClose size={20} />
                  </span>
                </div>

                <button
                  onClick={() => {
                    getLocation();
                    setOpenDropdown(false);
                  }}
                  className="w-full bg-red-500 text-white py-2 rounded-md 
                            hover:bg-red-400 transition"
                >
                  Detect my location
                </button>
              </div>
            )}
          </div>
        </div>
        {/* MOBILE MENU BUTTON */}

        <button
          className="md:hidden text-3xl"
          onClick={() => setMobileMenu(true)}
        >
          <HiMenuAlt3 />
        </button>
        {/* MENU */}
        <nav className="hidden md:flex gap-7 items-center">
          <ul className="flex flex-wrap gap-2 md:gap-6 items-center text-sm md:text-xl font-semibold">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative pb-1 cursor-pointer
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[2px] after:bg-red-500 after:w-0
     hover:after:w-full after:transition-all after:duration-300
     ${isActive ? "after:w-full" : ""}`
              }
            >
              <li>Home</li>
            </NavLink>

            <NavLink
              to="/products"
              className={({ isActive }) =>
                `relative pb-1 cursor-pointer
after:content-[''] after:absolute after:left-0 after:-bottom-1
after:h-[2px] after:bg-red-500 after:w-0
hover:after:w-full after:transition-all after:duration-300
${isActive ? "after:w-full" : ""}`
              }
            >
              <li>Products</li>
            </NavLink>

            <NavLink
              to="/orders"
              className={({ isActive }) =>
                `relative pb-1 cursor-pointer
after:content-[''] after:absolute after:left-0 after:-bottom-1
after:h-[2px] after:bg-red-500 after:w-0
hover:after:w-full after:transition-all after:duration-300
${isActive ? "after:w-full" : ""}`
              }
            >
              <li>Orders</li>
            </NavLink>

            <NavLink
              to="/About"
              className={({ isActive }) =>
                `relative pb-1 cursor-pointer
after:content-[''] after:absolute after:left-0 after:-bottom-1
after:h-[2px] after:bg-red-500 after:w-0
hover:after:w-full after:transition-all after:duration-300
${isActive ? "after:w-full" : ""}`
              }
            >
              <li>About</li>
            </NavLink>

            <NavLink
              to="/Contact"
              className={({ isActive }) =>
                `relative pb-1 cursor-pointer
after:content-[''] after:absolute after:left-0 after:-bottom-1
after:h-[2px] after:bg-red-500 after:w-0
hover:after:w-full after:transition-all after:duration-300
${isActive ? "after:w-full" : ""}`
              }
            >
              <li>Contact</li>
            </NavLink>
          </ul>

          {/* 🛒 CART ICON */}
          <Link to="/cart" className="relative inline-block">
            <IoCartOutline className="h-5 w-5 md:h-7 md:w-7" />

            {/* 🔥 CART COUNT BADGE */}
            {cartCount > 0 && (
              <span className="bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white text-sm font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          {/* AUTH */}
          <div>
            <SignedOut>
              <SignInButton className="bg-blue-500 text-white px-2 py-1 rounded-md cursor-pointer text-xs" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </nav>
        {/* MOBILE SIDEBAR */}

        <div
          className={`
  fixed
  top-0
  left-0
  h-screen
  w-[260px]
  bg-white
  shadow-2xl
  z-50
  p-6
  transform
  transition-transform
  duration-300
  ${mobileMenu ? "translate-x-0" : "-translate-x-full"}
  md:hidden
`}
        >
          {/* TOP */}

          <div className="flex justify-between items-center mb-10">
            <h1 className="text-3xl font-bold text-blue-600">
              <span className="text-red-500 font-serif">F</span>lipmart
            </h1>

            <button
              onClick={() => setMobileMenu(false)}
              className="
    bg-gray-100
    hover:bg-red-500
    hover:text-white
    p-2
    rounded-full
    shadow-md
    transition-all
    duration-300
    hover:rotate-90
  "
            >
              <CgClose size={28} />
            </button>
          </div>

          {/* MOBILE MENU */}

          <ul className="flex flex-col gap-4 text-lg font-semibold">
            <NavLink
              to="/"
              onClick={() => setMobileMenu(false)}
              className="
    bg-gray-100
    hover:bg-gradient-to-r
    hover:from-red-500
    hover:to-purple-500
    hover:text-white
    px-4
    py-3
    rounded-xl
    transition-all
    duration-300
    shadow-sm
  "
            >
              🏠 Home
            </NavLink>

            <NavLink
              to="/products"
              onClick={() => setMobileMenu(false)}
              className="
    bg-gray-100
    hover:bg-gradient-to-r
    hover:from-red-500
    hover:to-purple-500
    hover:text-white
    px-4
    py-3
    rounded-xl
    transition-all
    duration-300
    shadow-sm
  "
            >
              🛍 Products
            </NavLink>

            <NavLink
              to="/orders"
              onClick={() => setMobileMenu(false)}
              className="
    bg-gray-100
    hover:bg-gradient-to-r
    hover:from-red-500
    hover:to-purple-500
    hover:text-white
    px-4
    py-3
    rounded-xl
    transition-all
    duration-300
    shadow-sm
  "
            >
              📦 Orders
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setMobileMenu(false)}
              className="
    bg-gray-100
    hover:bg-gradient-to-r
    hover:from-red-500
    hover:to-purple-500
    hover:text-white
    px-4
    py-3
    rounded-xl
    transition-all
    duration-300
    shadow-sm
  "
            >
              ℹ️ About
            </NavLink>

            <NavLink
              to="/contact"
              onClick={() => setMobileMenu(false)}
              className="
    bg-gray-100
    hover:bg-gradient-to-r
    hover:from-red-500
    hover:to-purple-500
    hover:text-white
    px-4
    py-3
    rounded-xl
    transition-all
    duration-300
    shadow-sm
  "
            >
              📞 Contact
            </NavLink>
          </ul>

          {/* CART */}

          <Link
            to="/cart"
            className="
  flex
  items-center
  gap-3
  mt-10
  bg-gradient-to-r
  from-red-500
  to-purple-500
  text-white
  px-4
  py-3
  rounded-xl
  shadow-lg
"
            onClick={() => setMobileMenu(false)}
          >
            <IoCartOutline className="h-7 w-7" />

            <span className="font-semibold">Cart</span>
          </Link>

          {/* AUTH */}

          <div
            className="
    mt-10
    border-t
    pt-6
    flex
    items-center
    gap-4
  "
          >
            <SignedOut>
              <SignInButton className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer" />
            </SignedOut>

            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </div>

        {/* OVERLAY */}

        {mobileMenu && (
          <div
            className="
      fixed
      inset-0
      bg-black/40
      z-40
      md:hidden"
            onClick={() => setMobileMenu(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Navbar;
