import React from "react";
import Img3 from "../assets/Img3.PNG";

function Hero() {
  return (
    <div className="bg-gray-300 text-black text-lg py-4 overflow-hidden text-center">
      {/* 🔔 Scrolling Offer Text */}
      <marquee
  behavior="scroll"
  direction="left"
  scrollamount="10"
  className="my-0.5 py-0.5 text-base md:text-lg"
>
  🎉 Welcome to Balaji Crackers! Best quality crackers at unbeatable prices.
  🚀 Festive offers are live now — Hurry up and grab your favorite items!
  📢 In Tamil Nadu: Minimum order ₹1000 | Other States: Minimum order ₹5000
</marquee>

      {/* 🖼 Hero Image */}
      <img
        src={Img3}
        alt="Balaji Crackers"
        className="
          mx-auto my-1 rounded-lg shadow-lg
          w-full h-[300px] sm:h-[320px] md:h-[420px]
          object-cover
        "
      />

      {/* 🎯 Action Buttons */}
      <div className="flex justify-center gap-6 mt-4 flex-wrap">
        {/* ✅ Order Now Button */}
        <a
          href="tel:9360938742"
          className="group relative px-6 py-3 rounded-full font-semibold text-white 
                     bg-gradient-to-r from-green-500 to-green-700 
                     shadow-lg overflow-hidden transition-all duration-300"
        >
          <span className="relative z-10 flex items-center gap-2">
            📞 Order Now
          </span>
          <span
            className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-red-500 
                       translate-x-full group-hover:translate-x-0 
                       transition-transform duration-300"
          ></span>
        </a>

        {/* ✅ Download Price Button */}
        <a
          href="https://drive.google.com/file/d/1XhwGn1c0f3OIIs8vHXv915i8GxdiGzvd/view?usp=drivesdk s" // ✅ PDF should be inside public folder
          download
          className="group relative px-6 py-3 rounded-full font-semibold text-white 
                     bg-gradient-to-r from-blue-500 to-blue-700 
                     shadow-lg overflow-hidden transition-all duration-300"
        >
          <span className="relative z-10 flex items-center gap-2">
            ⬇️ Download Price
          </span>
          <span
            className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 
                       -translate-x-full group-hover:translate-x-0 
                       transition-transform duration-300"
          ></span>
        </a>
      </div>
    </div>
  );
}

export default Hero;
