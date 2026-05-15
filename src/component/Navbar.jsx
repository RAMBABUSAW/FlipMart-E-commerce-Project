import { MapPinIcon } from "lucide-react";
import React from "react";
import { useCart } from "../context/CartContext";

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
  const { cartCount } = useCart(); // ✅ YAHI ADD KIYA HAI

  return (
    <div className="bg-white py-3 shadow-2xl">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* LOGO + LOCATION */}
        <div className="flex gap-7 items-center">
          {/* Logo */}
          <Link to="/">
            <h1 className="text-3xl font-bold text-blue-600">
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

              <span className="font-semibold leading-5">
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

        {/* MENU */}
        <nav className="flex gap-7 items-center">
          <ul className="flex gap-6 items-center text-xl font-semibold">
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
            <IoCartOutline className="h-7 w-7" />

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
              <SignInButton className="bg-blue-500 text-white px-3 py-1 rounded-md cursor-pointer" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
