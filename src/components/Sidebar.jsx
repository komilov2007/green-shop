import React from 'react';
import SideFoto from '../img/sidebar.png';
export default function Sidebar() {
  return (
    <div className="w-[220px] hidden lg:block">
      <h2 className="font-semibold text-xl mb-3">Categories</h2>
      <ul className="space-y-2 text-gray-700">
        <li className="flex justify-between">
          <span>House Plants</span> <span>(33)</span>
        </li>
        <li className="flex justify-between">
          <span>Potter Plants</span> <span>(12)</span>
        </li>
        <li className="flex justify-between">
          <span>Seeds</span> <span>(65)</span>
        </li>
        <li className="flex justify-between">
          <span>Small Plants</span> <span>(39)</span>
        </li>
        <li className="flex justify-between">
          <span>Big Plants</span> <span>(23)</span>
        </li>
        <li className="flex justify-between">
          <span>Succulents</span> <span>(17)</span>
        </li>
        <li className="flex justify-between">
          <span>Gardening</span> <span>(19)</span>
        </li>
        <li className="flex justify-between">
          <span>Accessories</span> <span>(81)</span>
        </li>
      </ul>
      <h2 className="font-semibold text-xl mt-8 mb-3">Price Range</h2>
      <input type="range" className="w-full text-green-600 cursor-pointer" />
      <button className="mt-4 bg-green-600 text-white w-full py-2 rounded-md">
        Filter
      </button>
      <div className="mt-10 bg-[#DFF1E0] p-4 rounded-lg">
        <h2 className="text-xl font-bold text-green-600">Super Sale</h2>
        <p className="text-sm">UP TO 75% OFF</p>
        <img src={SideFoto} alt="sale" className="mt-4" />
      </div>
    </div>
  );
}
