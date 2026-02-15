"use client";
import Image from "next/image";
import React from "react";

const Wishlist = ({clearWishlist, addToCart, activePanel, handlepanel, wishList }) => {
  return (
    <div
      className={`transfrom transition-transform duration-300   flex flex-col justify-between gap-5 bg-zinc-100 fixed z-40 top-0 right-0 py-7  bottom-0 left-auto w-[400px] border-l border-zinc-3001 ${activePanel === "wishlist" ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* Heading */}
      <div className="px-10">
        <h3 className="text-3xl font-bold text-zinc-800 text-center">
          Your Wishlist
        </h3>
      </div>

      {/* Cart Items */}
      <div className="flex-1 flex-col gap-2">
        {wishList.length === 0 ? (
          <p className="text-center text-zinc-800">Your wishlist is empty!</p>
        ) : (
          wishList.map((product, index) => {
            return (
              <div
              key={index}
                className={`flex items-center gap-3  px-5 py-1 border-y-1 border-zinc-300 ${index % 2 === 0 ? "bg-blue-100" : "bg-white"}`}
              >
                <div className="w-20 h-20  bg-red-300">
                  <Image
                    src={product.image}
                    alt="Company Logo"
                    width={200}
                    height={200}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex justify-between">
                    <h4 className="font-semibold text-zinc-800 text-lg">
                      {product.name}
                    </h4>
                    <p className="text-sm text-zinc-500">{product.addDate}</p>
                  </div>

                  <div className="flex justify-between">
                    <div>
                      {product.onsale && (
                        <span className="text-zinc-700 font-semibold text-lg mr-4 line-through">
                          ${product.oldprice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-red-500 font-semibold text-lg">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                    <button 
                    onClick={
                      ()=>addToCart(product)


                    }
                    className="bg-blue-600 text-white text-sm px-5 py-[5px] active:bg-blue-700 cursor-pointer rounded-full ">
                      
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Cart Total */}

      {/* Buttons */}
      <div className=" flex gap-x-2 px-10">
        <button
          onClick={() => handlepanel("null")}
          className="bg-blue-600 text-white flex-1 h-[7vh] cursor-pointer active:bg-blue-700"
        >
          Close
        </button>
        <button
        onClick={()=>clearWishlist()}
        className="bg-blue-600 text-white flex-1 h-[7vh] cursor-pointer active:bg-blue-700">
          Clear All
        </button>
      </div>
    </div>
  );
};

export default Wishlist;
