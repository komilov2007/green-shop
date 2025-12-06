import React from 'react';
import LogFoot from '../img/foot.png';
import Logo from '../img/logo.png';
export default function Footer() {
  return (
    <footer className="bg-white w-full border-t mt-10 text-gray-700">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Card 1 */}
        <div className="flex flex-col items-start">
          <img src={LogFoot} alt="care" className="w-12 h-12 mb-3" />
          <h3 className="font-semibold text-lg">Garden Care</h3>
          <p className="text-sm mt-2">
            We are an online plant shop offering a wide range of cheap and
            trendy plants.
          </p>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col items-start">
          <img src={LogFoot} alt="renovation" className="w-12 h-12 mb-3" />
          <h3 className="font-semibold text-lg">Plant Renovation</h3>
          <p className="text-sm mt-2">
            We are an online plant shop offering a wide range of cheap and
            trendy plants.
          </p>
        </div>

        {/* Card 3 */}
        <div className="flex flex-col items-start">
          <img src={LogFoot} alt="watering" className="w-12 h-12 mb-3" />
          <h3 className="font-semibold text-lg">Watering Garden</h3>
          <p className="text-sm mt-2">
            We are an online plant shop offering a wide range of cheap and
            trendy plants.
          </p>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-lg mb-3">
            Would you like to join newsletters?
          </h3>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="enter your email address..."
              className="border rounded-md px-3 py-2 w-full text-sm"
            />
            <button className="bg-green-600 text-white px-5 py-2 rounded-md text-sm">
              Join
            </button>
          </div>
          <p className="text-xs mt-3">
            We usually post offers and challenges in newsletter. We’re your
            online houseplant destination. We offer a wide range of houseplants
            and accessories shipped directly from our (greenhouse to yours).
          </p>
        </div>
      </div>

      {/* Middle Info Bar */}
      <div className="bg-green-50 py-6 border-t">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <img src={Logo} alt="logo" className="w-34" />
            <p>70 West Buckingham Ave, Farmingdale, NY 11735</p>
          </div>
          <p>contact@greenshop.com</p>
          <p>+88 01911 717 490</p>
        </div>
      </div>

      {/* Bottom links */}
      <div className="max-w-7xl  mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-6 text-sm">
        <div>
          <h4 className="font-semibold mb-2">My Account</h4>
          <ul className="space-y-1">
            <li>My Account</li>
            <li>Our stores</li>
            <li>Contact us</li>
            <li>Career</li>
            <li>Specials</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Help & Guide</h4>
          <ul className="space-y-1">
            <li>Help Center</li>
            <li>How to Buy</li>
            <li>Shipping & Delivery</li>
            <li>Product Policy</li>
            <li>How to Return</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Categories</h4>
          <ul className="space-y-1">
            <li>House Plants</li>
            <li>Potter Plants</li>
            <li>Seeds</li>
            <li>Small Plants</li>
            <li>Accessories</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Social Media</h4>
          <div className="flex gap-3 text-xl">
            <i className="fab fa-facebook"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-youtube"></i>
          </div>
          <div className="mt-4">
            <p className="font-semibold mb-2">We accept</p>
            <div className="flex gap-3">
              <img src={LogFoot} className="h-5" />
              <img src={LogFoot} className="h-5" />
              <img src={LogFoot} className="h-5" />
            </div>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-gray-500 py-4 border-t">
        © 2021 GreenShop. All Rights Reserved.
      </p>
    </footer>
  );
}
