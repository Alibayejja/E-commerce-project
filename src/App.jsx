import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Product from "./components/Product";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => setCartItems((prev) => [...prev, product]);
  const removeFromCart = (id) =>
    setCartItems((prev) => prev.filter((item) => item.id !== id));

  return (
    <>
      <Navbar cartCount={cartItems.length} />

      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Product addToCart={addToCart} />
            </>
          }
        />

        {/* CART PAGE بوحدها */}
        <Route
          path="/cart"
          element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />}
        />

        {/* WISHLIST (إلا عندك كومبونونت ديالو بدّلو) */}
        <Route
          path="/wishlist"
          element={
            <>
              <Hero />
              <Product addToCart={addToCart} />
            </>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
