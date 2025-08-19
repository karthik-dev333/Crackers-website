import React from "react";
import Img2 from "./assets/Img2.jpg"; // adjust path if needed

export default function Hero() {
  return (
    <section
      className="w-full h-screen bg-cover bg-center  flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${Img2})` }}
    >
      {/* Overlay for better text visibility */}
      <div className="bg-black bg-opacity-40 p-6 rounded-lg text-center max-w-md">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Welcome to Balaji Crackers
        </h1>
        <p className="text-sm sm:text-base">
          Your trusted shop for quality crackers at the best prices.
        </p>
      </div>
    </section>
  );
}
