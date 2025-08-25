import React, { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CardContext"; // 👈 import context

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems } = useCart(); // 👈 get cart items from context

  // 🟡 Common NavLink style function
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-300 font-bold"
      : "hover:text-yellow-300 transition-colors";

  return (
    <header className="bg-red-600 shadow-md p-4 flex items-center justify-between relative">
      {/* Left: Logo / Shop Name */}
      <div className="text-white font-bold text-2xl">Balaji Crackers</div>

      {/* Desktop Menu */}
      <nav className="hidden md:flex space-x-6 text-white font-medium">
        <NavLink to="/" className={navLinkClass}>
          Home
        </NavLink>
        <NavLink to="/products" className={navLinkClass}>
          Products
        </NavLink>
        <NavLink to="/about" className={navLinkClass}>
          About
        </NavLink>
        <NavLink to="/contact" className={navLinkClass}>
          Contact
        </NavLink>
      </nav>

      {/* Right Side: Cart + Mobile Toggle */}
      <div className="flex items-center space-x-6">
        {/* Cart Icon with Badge */}
        <Link to="/cart" className="relative">
          <ShoppingCart className="w-6 h-6 text-white hover:text-yellow-300 cursor-pointer" />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">
              {cartItems.length}
            </span>
          )}
        </Link>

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

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-red-700 text-white flex flex-col md:hidden shadow-lg z-50">
          <NavLink
            to="/"
            className="p-4 border-b border-red-500 hover:bg-red-500"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className="p-4 border-b border-red-500 hover:bg-red-500"
            onClick={() => setIsMenuOpen(false)}
          >
            Products
          </NavLink>
          <NavLink
            to="/about"
            className="p-4 border-b border-red-500 hover:bg-red-500"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className="p-4 border-b border-red-500 hover:bg-red-500"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </NavLink>
        </div>
      )}
    </header>
  );
}

export default Header;
