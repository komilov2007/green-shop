import React, { useState } from 'react';
import { FaHeart, FaRegHeart, FaShoppingCart } from 'react-icons/fa';

export default function ProductCard({ item, onAddToCart }) {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
  };

  return (
    <div className="hover:shadow-xl rounded-lg border p-4 transition bg-white">
      <div className="relative">
        {item.discount && (
          <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
            {item.discount}% OFF
          </span>
        )}

        <img
          src={item.img}
          alt={item.name}
          className="w-full h-64 object-contain"
        />
      </div>

      <h3 className="text-lg font-semibold mt-4">{item.name}</h3>

      <p className="text-green-600 font-bold text-xl">${item.price}</p>

      <div className="flex justify-between items-center mt-4">
        {/* ADD TO CART */}
        <button
          onClick={() => onAddToCart(item)}
          className="flex items-center gap-2 text-sm bg-green-600 text-white px-3 py-2 rounded active:scale-95 transition"
        >
          <FaShoppingCart /> Add to cart
        </button>

        {/* LIKE BUTTON */}
        <button
          className="text-gray-600 text-2xl hover:text-red-500 transition"
          onClick={toggleLike}
        >
          {liked ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
        </button>
      </div>
    </div>
  );
}
