import React from "react";

// ✅ Import images
import Brand1 from "../assets/Brand1.png";
import Brand2 from "../assets/Brand2.webp";
import Brand3 from "../assets/Brand4.jpeg";
import Brand4 from "../assets/Brand5.webp";

function About() {
  const features = [
    { title: "Home Delivery", icon: "🚚" },
    { title: "Up to 80% Discount", icon: "💰" },
    { title: "Best Quality Crackers", icon: "✨" },
  ];

  return (
    <section className="w-full bg-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Why Choose Section */}
        <div className="text-center mb-6">
          <h3 className="text-2xl font-semibold mb-2">
            Why Choose Balaji Crackers?
          </h3>
          <p className="text-gray-700 text-lg">
            We provide the best quality crackers with safe packaging, home
            delivery, and amazing discounts up to 80% during festive seasons.
            Celebrate joyfully with Balaji Crackers!
          </p>
        </div>

        {/* Three Feature Boxes */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-red-600 text-white rounded-lg shadow-md p-6 flex flex-col items-center text-center"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
            </div>
          ))}
        </div>

        {/* Brand Partners Section */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-6">Our Brand Partners</h2>

          {/* Single Box with 4 Logos */}
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center">
              <img
                src={Brand1}
                alt="Brand 1"
                className="w-32 h-20 mx-auto object-contain"
              />
              <img
                src={Brand2}
                alt="Brand 2"
                className="w-32 h-20 mx-auto object-contain"
              />
              <img
                src={Brand3}
                alt="Brand 3"
                className="w-32 h-20 mx-auto object-contain"
              />
              <img
                src={Brand4}
                alt="Brand 4"
                className="w-32 h-20 mx-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;


