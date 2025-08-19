import React from "react";
import { useCart } from "../context/CardContext";
import Img4 from "../assets/Img4.PNG"

// ✅ Proper imports from src/assets
import Crack1 from "../assets/Crack1wala.png";
import Crack2 from "../assets/Crack2shots.png";
import Crack3 from "../assets/Crack11mini.png";   // file extension check pannunga
import Crack4 from "../assets/Crack4rocket.jpeg";
import Rockets from "../assets/Crack5pus.png";
import Fountains from "../assets/Crack6popup.jpeg";
import CrackerBox from "../assets/Crack7lakshmi.jpg";
import BigBombs from "../assets/Crack8gift.jpg";
import Snake from "../assets/Crack1colorshot.webp";
import Wheel from "../assets/Crack10variety.png";

const products = [
  { id: 1, name: "1000 wala", price: 150, image: Crack1 },
  { id: 2, name: "Sparkles", price: 200, image: Crack2 },
  { id: 3, name: "Mini rocket", price: 120, image: Crack3 },
  { id: 4, name: "Rocket", price: 100, image: Crack4 },
  { id: 5, name: "Sparkles", price: 250, image: Rockets },
  { id: 6, name: "Pop up", price: 300, image: Fountains },
  { id: 7, name: "Laksmi(1pkt)", price: 500, image: CrackerBox },
  { id: 8, name: "Gift box(30item)", price: 450, image: BigBombs },
  { id: 9, name: "Color shots(big3)", price: 80, image: Snake },
  { id: 10, name: "30 shots", price: 120, image: Wheel },
];

function Product() {
  const { addToCart } = useCart();

  return (
    <section className="w-full bg-gray-300 py-8">
      <div className="container mx-auto px-4">
        {/* Full-width Image */}
        <div className="w-full">
          <img
            src={Img4}
            alt="About Balaji Crackers"
            className="w-full h-auto rounded-lg shadow-md"
          />
          <h2 className="text-3xl font-bold text-center mb-8">Order now</h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-red-600 font-bold mb-4">₹{product.price}</p>
              <button
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Product;
