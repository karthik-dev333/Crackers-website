import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Corporate / Bulk Enquiries</li>
            <li>Become a Channel Partner</li>
            <li>Quick Enquiry</li>
            <li>Quick Users</li>
            <li>Top Brands</li>
            <li>Local Languages</li>
            <li>Sivakasi Crackers</li>
            <li>Pattasu Online</li>
            <li>Pollution Free Crackers</li>
            <li>Seasonal Greeting</li>
            <li>Diwali Gift Boxes</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-lg font-bold mb-4">Company</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Blog</li>
            <li>Vendor Conduct</li>
            <li>Customer Pickup Points</li>
            <li>Rewards & Referrals</li>
            <li>Chit Schemes</li>
            <li>Trademark Certificate</li>
          </ul>
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 mt-3 rounded">
            Download Price List
          </button>
        </div>

        {/* Policy Information */}
        <div>
          <h3 className="text-lg font-bold mb-4">Policy Information</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Cancellation & Refund</li>
            <li>Shipping & Delivery Chart</li>
            <li>Fire Safety Tips</li>
            <li>FAQs</li>
            <li>Important Updates</li>
            <li>Sell on Bijili</li>
          </ul>
        </div>

        {/* Offers & Social */}
        <div>
          <h3 className="text-lg font-bold mb-4">To know our offers</h3>
          <div className="flex">
            <input
              type="email"
              placeholder="Email Address..."
              className="w-full p-2 rounded-l text-black"
            />
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 rounded-r">
              Subscribe
            </button>
          </div>
          <p className="mt-4">Follow us on social networks</p>
          <div className="flex space-x-3 mt-2">
            <FaFacebookF className="cursor-pointer hover:text-blue-500" />
            <FaInstagram className="cursor-pointer hover:text-pink-500" />
            <FaTwitter className="cursor-pointer hover:text-blue-400" />
            <FaPinterestP className="cursor-pointer hover:text-red-500" />
            <FaYoutube className="cursor-pointer hover:text-red-600" />
          </div>
          <p className="mt-4 text-sm">Email ID: karthikkumark758@gmail.com</p>
        </div>
      </div>

      <hr className="border-gray-700 my-6" />
      <p className="text-center text-gray-400 text-sm">
        Copyright © 2018-2025 Balaji Crackers, Sivakasi. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
