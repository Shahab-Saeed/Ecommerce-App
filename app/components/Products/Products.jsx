"use client";

import React, { useState } from "react";
import ProductList from "@/app/components/Products/Product";
import { GoHeartFill } from "react-icons/go";
import Image from "next/image";

const Products = ({wishList, addToWishlist, searchTerm, addToCart}) => {
  const categories = [
    "All",
    "Mens",
    "Womens",
    "Kids",
    "New Arrivals",
    "On Sale",
  ];
  const [activetab, setactivetab] = useState("All");


  const filterItems=ProductList.filter(item=>{
   const matchesCategory=
   ( activetab=="All") ||
   (activetab=== 'New Arrivals' && item.newArrival) ||
   (activetab === "On Sale" && item.onsale) ||
   (activetab === item.category)


    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());

   return matchesCategory && matchesSearch
  })

  const renderproduct = filterItems.map((productitem) => {
    return (
      // Card
      <div
        key={productitem.id} // ✅ ADD THIS
        className="bg-zinc-100 rounded-lg p-5 border-1 border-zinc-300"
      >
        <div className="flex justify-between items-center">
          <button 
          onClick={()=>addToWishlist(productitem)}
          className={`text-3xl cursor-pointer ${wishList.some(item=> item.id=== productitem.id) ? "text-red-600":"text-zinc-300"}`}>
            <GoHeartFill />
          </button>

          <div>
            {(productitem.onsale || productitem.newArrival) && (
              <span
                className={` px-3 py-1 text-white
                ${productitem.onsale ? "bg-red-600" : "bg-green-600"}`}
              >
                {productitem.onsale ? "Sale" : "New"}
              </span>
            )}
          </div>
        </div>

        {/* Card Image */}
        <div className=" w-full h-[30vh]">
          <Image
            src={productitem.image}
            alt="Company Logo"
            width={200}
            height={200}
          />
        </div>

        {/* Card Details */}
        <div className="text-center mt-3">
          <h3 className="text-[1.4rem] font-semibold">{productitem.name}</h3>
          <div className="mt-1 mb-5">
            {productitem.onsale && (
              <span className="text-zinc-700 font-semibold text-lg mr-8 line-through">
                ${productitem.oldprice.toFixed(2) }
              </span>
            )}
             <span className="text-red-500 font-semibold text-lg">
                ${productitem.price.toFixed(2)}
              </span>
          </div>
          <button
          onClick={()=>addToCart(productitem)}
          className="bg-blue-600 text-white text-lg  py-3 w-full rounded-lg cursor-pointer active:bg-blue-700">
            Add To Cart
          </button>
        </div>
      </div>
    );
  });

  return (
    <section id="product-section" className="max-w-[1100px] px-12 mx-auto py-10 ">
      {/* Tabs */}
      <div className="flex gap-3 justify-center items-center mt-8">
        {categories.map((category) => {
          return (
            <button
              key={category}
              className={` px-8 py-2 rounded-full text-lg cursor-pointer
                        ${activetab === category ? "bg-blue-600 text-white" : "bg-zinc-100 text-zinc-800"}
                        `}
              onClick={() => setactivetab(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Product Listing */}
      <div className="grid grid-cols-4 gap-9 mt-12 ">
        {
            filterItems.length === 0 ?
            <p className="text-center col-span-4 text-zinc-800 text-lg">No Product Found</p> : renderproduct
        }
        
        </div>
    </section>
  );
};

export default Products;
