"use client";
import Link from "next/link";
import Image from "next/image";
import { IoSearch } from "react-icons/io5";
import { GoHeartFill } from "react-icons/go";
import { HiMiniShoppingBag } from "react-icons/hi2";

const Navbar = ({
  wishList,
  handlescroll,
  setsearchTerm,
  isscrolled,
  handlepanel,
  tootalItems,
}) => {
  return (
    <header
      className={`bg-white fixed top-0 left-0 right-0 ${
        isscrolled ? "shadow-lg" : ""
      } z-30`}
    >
      <nav className="max-w-[1100px] px-12 mx-auto h-[14vh] flex items-center justify-between max-sm:px-4">
        
        {/* Logo */}
        <Link href="#" className="flex w-15 h-15 bg-zinc-100 rounded-full">
          <Image
            src="/logo.png"
            alt="Company Logo"
            width={300}
            height={300}
            className="w-full h-full object-contain p-2"
          />
        </Link>

        {/* Nav Actions */}
        <div className="flex items-center gap-x-5 max-sm:gap-x-2">

          {/* Search Field */}
          <div className="flex items-center p-1 rounded-full border-2 border-blue-600
                          max-sm:w-[150px]">

            <input
              onFocus={handlescroll}
              onChange={(e) => setsearchTerm(e.target.value)}
              className="h-[5vh] pl-4 flex-1 focus:outline-none
                         max-sm:h-[4vh] max-sm:text-sm max-sm:pl-2"
              type="text"
              placeholder="Search..."
              autoComplete="off"
            />

            <button
              className="flex items-center justify-center
                         w-10 h-10
                         max-sm:w-8 max-sm:h-8
                         rounded-full bg-blue-600 text-white text-xl"
            >
              <IoSearch />
            </button>
          </div>

          {/* Wishlist */}
          <button
            onClick={() => handlepanel("wishlist")}
            className="text-[1.7rem] text-zinc-800 relative cursor-pointer"
          >
            <GoHeartFill />

            {wishList.length > 0 && (
              <span className="flex justify-center items-center absolute top-4 right-4 border-2 border-white bg-red-600 text-white w-5 h-5 rounded-full text-[14px]">
                {wishList.length}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            onClick={() => handlepanel("cart")}
            className="text-[1.7rem] text-zinc-800 relative cursor-pointer"
          >
            <HiMiniShoppingBag />

            {tootalItems > 0 && (
              <span className="flex justify-center items-center absolute top-4 right-4 border-2 border-white bg-red-600 text-white w-5 h-5 rounded-full text-[14px]">
                {tootalItems}
              </span>
            )}
          </button>

        </div>
      </nav>
    </header>
  );
};

export default Navbar;
