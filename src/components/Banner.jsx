import React from 'react';
import BannerFoto from '../img/heroFoto.png';
export default function Banner() {
  return (
    <div className="bg-[#F5F5F5] rounded-xl p-10 flex justify-between items-center">
      <div className="max-w-lg">
        <p className="text-gray-500 uppercase text-sm">Welcome to Greenshop</p>
        <h1 className="text-4xl font-extrabold leading-tight mt-3">
          LET’S MAKE A <br /> BETTER{' '}
          <span className="text-green-600">PLANET</span>
        </h1>
        <p className="text-gray-600 mt-4">
          We are an online plant shop offering a wide range of natural & stylish
          plants. Use our plants to create an unique Urban Jungle.
        </p>
        <button className="mt-6 bg-green-600 text-white px-6 py-3 rounded-md">
          SHOP NOW
        </button>
      </div>

      <img src={BannerFoto} alt="plant" className="w-[350px]" />
    </div>
  );
}
