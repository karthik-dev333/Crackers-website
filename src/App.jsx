import React from "react";
import Header from './components/Header';
import Hero from './components/Hero';
import Product from './components/Product';
import About from './components/About';
import Footer from './components/Footer';
import { CartProvider } from './context/CardContext';


function App() {
  return (
    <CartProvider>
      <Header />
      <Hero/>
      <Product />
      <About/>
      <Footer/>
    </CartProvider>
  );
}

export default App;
