import { memo } from 'react';
import Logo from '../img/logo.png';
import { CiSearch } from 'react-icons/ci';
import { SlBasket } from 'react-icons/sl';
import { Button } from 'antd';
const Header = () => {
  return (
    <header className="flex justify-between items-center py-6">
      <img src={Logo} alt="Logo" />
      <ul className="flex gap-8 font-medium text-gray-700">
        <li>Home</li>
        <li>Shop</li>
        <li>Plant Care</li>
        <li>Blogs</li>
      </ul>
      <div className="flex gap-4">
        <button>
          <CiSearch />
        </button>
        <button>
          <SlBasket />
        </button>
        <button>
          <Button type="primary" className="ml-4 bg-green-600 border-green-600">
            Cart
          </Button>
        </button>
      </div>
    </header>
  );
};

export default memo(Header);
