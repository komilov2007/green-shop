import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

export default function BlogSection() {
  const blogs = [
    {
      id: 1,
      title: 'Cactus & Succulent Care Tips',
      date: 'September 12',
      read: 'Read in 2 minutes',
      img: 'https://t4.ftcdn.net/jpg/17/64/74/25/360_F_1764742599_Poso2bjcsZwcHE7HXNexTN6BfbcyUjZn.jpg',
    },
    {
      id: 2,
      title: 'Top 10 Succulents For Your Home',
      date: 'September 14',
      read: 'Read in 3 minutes',
      img: 'https://t4.ftcdn.net/jpg/17/64/74/25/360_F_1764742599_Poso2bjcsZwcHE7HXNexTN6BfbcyUjZn.jpg',
    },
    {
      id: 3,
      title: 'Cacti & Succulent Care Tips',
      date: 'September 15',
      read: 'Read in 2 minutes',
      img: 'https://t4.ftcdn.net/jpg/17/64/74/25/360_F_1764742599_Poso2bjcsZwcHE7HXNexTN6BfbcyUjZn.jpg',
    },
    {
      id: 4,
      title: 'Best Houseplants Room By Room',
      date: 'September 16',
      read: 'Read in 2 minutes',
      img: 'https://t4.ftcdn.net/jpg/17/64/74/25/360_F_1764742599_Poso2bjcsZwcHE7HXNexTN6BfbcyUjZn.jpg',
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto mt-20 px-6">
      {/* Top Banner Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CARD 1 */}
        <div className="flex bg-[#F5F5F5] border-2 border-green-500 rounded-xl p-6 items-center gap-6">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZGDUN5lTA4lnYqqLPTbmfkrzrPXyGXgAZWw&s"
            className="w-40 h-40 object-contain"
          />
          <div>
            <h3 className="text-xl font-bold">
              SUMMER CACTUS <br /> & SUCCULENTS
            </h3>
            <p className="text-gray-600 text-sm mt-2">
              We are an online plant shop offering a wide range of cheap &
              trendy plants.
            </p>
            <button className="mt-4 flex items-center gap-2 text-green-600 font-semibold">
              Find More <FaArrowRight />
            </button>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="flex bg-[#F5F5F5] border-2 border-green-500 rounded-xl p-6 items-center gap-6">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZGDUN5lTA4lnYqqLPTbmfkrzrPXyGXgAZWw&s"
            className="w-40 h-40 object-contain"
          />
          <div>
            <h3 className="text-xl font-bold">
              STYLING TRENDS <br /> & MUCH MORE
            </h3>
            <p className="text-gray-600 text-sm mt-2">
              We are an online plant shop offering a wide range of cheap and
              trendy plants.
            </p>
            <button className="mt-4 flex items-center gap-2 text-green-600 font-semibold">
              Find More <FaArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* Blog posts */}
      <h2 className="text-center text-3xl font-bold mt-20">Our Blog Posts</h2>
      <p className="text-center text-gray-600 max-w-xl mx-auto mt-2">
        We are an online plant shop offering a wide range of cheap and trendy
        plants.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
        {blogs.map((item) => (
          <div
            key={item.id}
            className="shadow-lg rounded-xl overflow-hidden bg-white"
          >
            <img src={item.img} className="w-full h-52 object-cover" />

            <div className="p-4">
              <p className="text-green-600 text-sm font-semibold">
                {item.date} ❘ {item.read}
              </p>

              <h3 className="text-lg font-bold mt-2">{item.title}</h3>

              <button className="text-green-600 flex items-center gap-2 mt-4 font-semibold">
                Read More <FaArrowRight />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
