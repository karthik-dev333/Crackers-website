import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Product from "./components/Product";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CardContext";
import CartPopup from "./components/CartPopup/CartPopup";

function App() {
  return (
    <CartProvider>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Product />
              <About />
              <Contact />
            </>
          }
        />
        <Route path="/products" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<CartPopup />} />
      </Routes>

      <Footer />
    </CartProvider>
  );
}

export default App;
