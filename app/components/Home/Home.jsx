"use client";
import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import Banner from "../Bannner/Banner";
import Products from "../Products/Products";
import Wishlist from "../Wishlist/Wishlist";
import Cart from "../Cart/Cart";
import OrderSummary from "../OrderSummary/OrderSummary";
import OrderPlaced from "../OrderPlaced/OrderPlaced";

const Home = () => { 
  const [searchTerm, setsearchTerm] = useState("");
  const [isScroll, setisScroll] = useState(false);
  const [orderSummary, setorderSummary] = useState(false);
  const [orderPlaced, setorderPlaced] = useState(false);
  const [activePanel, setactivePanel] = useState(null);
  const [cart, setCart] = useState(() => {
    const storecart = localStorage.getItem("card");
    return storecart ? JSON.parse(storecart) : [];
  });
  const [wishList, setwishList] = useState(()=>{
    const storeWishlist=localStorage.getItem("wishlist");
    return storeWishlist ? JSON.parse(storeWishlist) : [];
  });

  // Total Calculations
  const subTotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  // Total Items
  const tootalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Shipping
  const shippingfee = tootalItems * 2;

  // Order Totak
  const orderTotal = subTotal * shippingfee;

  useEffect(() => {
    const changeNavbar = () => {
      setisScroll(window.scrollY > 10);
    };
    window.addEventListener("scroll", changeNavbar);
  }, []);

  // Save  Items to Local Storage
  useEffect(() => {
    localStorage.setItem("card", JSON.stringify(cart));
    localStorage.setItem("wishlist", JSON.stringify(wishList));
  }, [cart,wishList]);

  // Handle scroll
  const handlescroll = () => {
    const section = document.getElementById("product-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Cart & Wishlist  Handler
  const handlepanel = (tabname) => {
    setactivePanel((previous) => (previous == tabname ? null : tabname));
  };

  // Quantity Increment
  const quantityIncrement = (product) => {
    setCart(
      cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  };

  // Quantity Decrement
  const quantityDecrement = (product) => {
    setCart(
      cart.map((item) =>
        item.id === product.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  // Remove item from cart
  const removeitem = (product) => {
    setCart(cart.filter((item) => item.id !== product.id));
  };

  // Add to cart function
  const addToCart = (product) => {
    const alreadyAdded = cart.find((item) => item.id === product.id);
    if (alreadyAdded) {
      alert("Itemm is already added in the cart");
      return;
    }

    setCart([...cart, { ...product, quantity: 1 }]);
  };

  // Clear WIshlist
  const clearWishlist = () => {
    setwishList([]);
  };

  // Wishlist FUnction
  const addToWishlist = (product) => {
    const isinwishlist = wishList.some((item) => item.id === product.id);
    if (isinwishlist) {
      setwishList(wishList.filter((item) => item.id !== product.id));
    } else {
      const addDate = new Date().toLocaleString("en-GB");
      setwishList([...wishList, { ...product, addDate }]);
    }
  };

  return (
    <div>
      <Navbar
        tootalItems={tootalItems}
        isscrolled={isScroll}
        handlescroll={handlescroll}
        setsearchTerm={setsearchTerm}
        handlepanel={handlepanel}
        wishList={wishList}
      />
      {/* <Banner /> */}


      {/* <Products
        addToWishlist={addToWishlist}
        searchTerm={searchTerm}
        addToCart={addToCart}
        wishList={wishList}
      /> */}

      {/* <Cart
        setorderSummary={setorderSummary}
        shippingfee={shippingfee}
        orderTotal={orderTotal}
        subTotal={subTotal}
        quantityDecrement={quantityDecrement}
        quantityIncrement={quantityIncrement}
        removeitem={removeitem}
        activePanel={activePanel}
        handlepanel={handlepanel}
        cart={cart}
      /> */}


      {/* <Wishlist
        addToCart={addToCart}
        wishList={wishList}
        activePanel={activePanel}
        handlepanel={handlepanel}
        clearWishlist={clearWishlist}
      /> */}


      {/* {orderSummary && (
        <OrderSummary
          orderTotal={orderTotal}
          shippingfee={shippingfee}
          cart={cart}
          subTotal={subTotal}
          setorderPlaced={setorderPlaced}
          setorderSummary={setorderSummary}
          setCart={setCart}
        />
      )} */}

      {/* {orderPlaced && <OrderPlaced setorderPlaced={setorderPlaced} />} */}
    </div>
  );
};

export default Home;
