import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Banner from './components/Banner';
import ProductCard from './components/ProductCard';
import axios from 'axios';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import Header from './components/Header';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get('https://6905db6eee3d0d14c133f2d2.mockapi.io/api/product')
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="max-w-[1400px] mx-auto px-6 pt-6">
      <Header />
      <Banner />

      <div className="lg:flex lg:gap-10 mt-14">
        {/* Sidebar kichik ekranlarda banner ostida, katta ekranlarda yonida */}
        <aside className="mb-10 lg:mb-0 lg:w-64 flex-shrink-0">
          <Sidebar />
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <h2 className="text-xl mb-4">All Plants</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
      <BlogSection />
      <Footer />
    </div>
  );
}
