"use client";
import React from "react";
import Image from "next/image";

import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";

const Cart = ({setorderSummary,  shippingfee, orderTotal, subTotal, activePanel, handlepanel, quantityDecrement, cart, removeitem, quantityIncrement }) => {
  return (
    <div
      className={`transfrom transition-transform duration-300   flex flex-col justify-between gap-5 bg-zinc-100 fixed z-40 top-0 right-0 py-7  bottom-0 left-auto w-[400px] border-l border-zinc-3001 ${activePanel === "cart" ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* Heading */}
      <div className="px-10">
        <h3 className="text-3xl font-bold text-zinc-800 text-center">
          Your Cart
        </h3>
      </div>

      {/* Cart Items */}
      <div className="flex-1 flex-col flex gap-2 overflow-y-auto scroll">
        {/* Cart Image */}
      {
        cart.length==0 ? 
        <p className="text-zinc-800 text-center ">Your Cart is empty!</p>
        :
          cart.map((product, index) => {
          return (
            <div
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

              {/* Product Detail */}
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="font-semibold text-zinc-800 text-lg">
                    {product.name}
                  </h4>
                  <button 
                  onClick={()=>removeitem(product)}
                  className="w-8 h-8 mr-[27px] bg-red-600 rounded-full text-white flex justify-center items-center cursor-pointer active:bg-red-700">
                    <FaTrash />
                  </button>
                </div>

                <div className="flex justify-between">
                  <div >
                    {product.onsale && (
                      <span className="text-zinc-700 font-semibold text-lg mr-5 line-through">
                        ${product.oldprice.toFixed(2)}
                      </span>
                    )}
                    <span className="text-red-500 font-semibold text-lg">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex gap-2 text-[14px] cursor-pointer">
                    <button 
                    onClick={()=>quantityDecrement(product)}
                    className="w-7 h-7 bg-blue-600 rounded-full text-[14px] active:bg-blue-700 cursor-pointer text-white flex justify-center items-center">
                      <FaMinus />
                    </button>
                    <span >{product.quantity}</span>
                    <button
                    onClick={()=>quantityIncrement(product)}
                    className="w-7 h-7 bg-blue-600 rounded-full text-[14px] cursor-pointer active:bg-blue-700 text-white flex justify-center items-center">
                      <FaPlus />
                    </button>{" "}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      
      </div>

      {/* Cart Total */}
      <div className="px-10 border-y border-zinc-300">
        <div className="flex justify-between pt-2">
          <span className="text-zinc-800 ">Text</span>
          <span className="text-zinc-800">${subTotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between py-2">
          <span className="text-zinc-800 ">Shipping & Handlings</span>
          <span className="text-zinc-800">{  shippingfee.toFixed(2)}</span>
        </div>

        <div className="flex justify-between py-2 border-t border-zinc-300">
          <span className="font-bold text-lg text-blue-600">Order Total</span>
          <span className="font-bold text-lg text-blue-600">{orderTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Buttons */}
      <div className=" flex gap-x-2 px-10">
        <button
          onClick={() => handlepanel("null")}
          className="bg-blue-600 text-white flex-1 h-[7vh] cursor-pointer active:bg-blue-700"
        >
          Close
        </button>
        <button 
        onClick={()=>setorderSummary(true)}
        disabled={cart.length===0}
        className={`bg-blue-600 text-white flex-1 h-[7vh]   ${cart.length===0 ?  "bg-grey-400 cursor-not-allowed":"bg-blue-600 cursor-pointer"}`}>
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
