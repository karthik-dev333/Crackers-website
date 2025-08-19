import React, { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CardContext";
import CartPopup from "../components/CartPopup/CartPopup";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const { cartItems } = useCart();

  return (
    <header className="bg-red-600 shadow-md p-4 flex items-center justify-between relative">
      {/* Left: Shop Name */}
      <div className="text-white font-bold text-2xl">Balaji Crackers</div>

      {/* Desktop Menu */}
      <nav className="hidden md:flex space-x-6 text-white font-medium">
        <Link to="/" className="hover:text-yellow-300">Home</Link>
        <Link to="/products" className="hover:text-yellow-300">Products</Link>
        <Link to="/about" className="hover:text-yellow-300">About</Link>
        <Link to="/contact" className="hover:text-yellow-300">Contact</Link>
      </nav>

      {/* Right side buttons */}
      <div className="flex items-center space-x-6">
        {/* Cart Button */}
        <div
          className="relative cursor-pointer"
          onClick={() => setShowCart(!showCart)}
        >
          <ShoppingCart className="w-6 h-6 text-white hover:text-yellow-300" />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold rounded-full px-1">
              {cartItems.length}
            </span>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          {isMenuOpen ? (
            <X
              className="w-6 h-6 text-white cursor-pointer"
              onClick={() => setIsMenuOpen(false)}
            />
          ) : (
            <Menu
              className="w-6 h-6 text-white cursor-pointer"
              onClick={() => setIsMenuOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Menu Links */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-red-700 text-white flex flex-col md:hidden">
          <Link
            to="/"
            className="p-4 border-b border-red-500 hover:bg-red-500"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/products"
            className="p-4 border-b border-red-500 hover:bg-red-500"
            onClick={() => setIsMenuOpen(false)}
          >
            Products
          </Link>
          <Link
            to="/about"
            className="p-4 border-b border-red-500 hover:bg-red-500"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/contact"
            className="p-4 border-b border-red-500 hover:bg-red-500"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      )}

      {/* Cart Popup */}
      {showCart && <CartPopup onClose={() => setShowCart(false)} />}
    </header>
  );
}

export default Header;
      
