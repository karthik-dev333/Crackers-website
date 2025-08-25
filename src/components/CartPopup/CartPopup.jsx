import React, { useState } from "react";
import { useCart } from "../../context/CardContext";
import { X } from "react-feather";
import { useNavigate } from "react-router-dom"; // 👈 for redirect

function CartPopup({ onClose }) {
  const { cartItems, setCartItems } = useCart();
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  const navigate = useNavigate();

  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [district, setDistrict] = useState("");
  const [taluk, setTaluk] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);

  // ✅ Confirm Order
  const handleOrderConfirm = () => {
    if (!name || !phone || !address) {
      alert("Please fill in all required fields.");
      return;
    }

    setOrderSuccess(true);
    setCartItems([]); // ✅ Clear cart

    // ⏳ Auto redirect
    setTimeout(() => {
      onClose();
      navigate("/");
    }, 2000);
  };

  // ✅ Remove single item from cart
  const removeItem = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
  };

  // ✅ Cancel → Go to Products page
  const handleCancel = () => {
    onClose();
    navigate("/products");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg mx-4 p-6 relative">
        
        {/* Top-right Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-lg"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

        {orderSuccess ? (
          <div className="text-green-600 text-center font-bold text-lg">
            ✅ Order Successfully Placed! <br />
            Redirecting to homepage...
          </div>
        ) : (
          <>
            {cartItems.length === 0 ? (
              <p className="text-gray-500">Your cart is empty.</p>
            ) : (
              <>
                {/* Cart Items */}
                <ul className="mb-4 max-h-40 overflow-y-auto">
                  {cartItems.map((item, index) => (
                    <li
                      key={index}
                      className="flex justify-between items-center mb-2 border-b pb-1"
                    >
                      <div>
                        <span>{item.name}</span>
                        <span className="ml-2 font-bold">₹{item.price}</span>
                      </div>
                      <button
                        onClick={() => removeItem(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X size={18} />
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Total */}
                <div className="flex justify-between font-bold border-t pt-2 mb-4">
                  <span>Total:</span>
                  <span>₹{totalPrice}</span>
                </div>

                {/* Order Form */}
                <input
                  type="text"
                  placeholder="Enter Name *"
                  className="border p-2 rounded w-full mb-2"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="tel"
                  placeholder="Enter Phone Number *"
                  className="border p-2 rounded w-full mb-2"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <textarea
                  placeholder="Enter Address *"
                  className="border p-2 rounded w-full mb-2"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Enter District"
                  className="border p-2 rounded w-full mb-2"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Enter Taluk"
                  className="border p-2 rounded w-full mb-4"
                  value={taluk}
                  onChange={(e) => setTaluk(e.target.value)}
                />

                {/* Buttons */}
                <div className="flex justify-between space-x-2">
                  <button
                    onClick={handleOrderConfirm}
                    className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 w-1/2"
                  >
                    Order Confirm
                  </button>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-400 text-white py-2 px-4 rounded hover:bg-gray-500 w-1/2"
                  >
                    Cancel
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default CartPopup;
