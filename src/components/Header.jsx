import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";
import { IoClose } from "react-icons/io5";
import { useState } from "react";
import { useSelector } from "react-redux";

function Header() {
  const cartItem = useSelector((state) => state.cart.cartItem);

  const [Open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-blue-600">SHOPNOW</h1>

        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>
          <Link to="/about" className="hover:text-blue-600">
            About
          </Link>
          <Link to="/shop" className="hover:text-blue-600">
            Shop
          </Link>
          <Link to="/cart" className="hover:text-blue-600">
            Cart
          </Link>

          <Link to="/contact" className="hover:text-blue-600">
            Contact
          </Link>
        </nav>

        <div>
          <button onClick={() => setOpen(!Open)} className="md:hidden text-2xl">
            {Open ? <IoClose /> : <CiMenuBurger />}
          </button>

          {Open && (
            <div className="absolute top-20 left-0 w-full bg-white shadow-md p-6 md:hidden">
              <nav className="flex flex-col gap-4 text-gray-700 font-medium">
                <Link to="/" className="hover:text-blue-600">
                  Home
                </Link>
                <Link to="/about" className="hover:text-blue-600">
                  About
                </Link>
                <Link to="/shop" className="hover:text-blue-600">
                  Shop
                </Link>
                <Link to="/contact" className="hover:text-blue-600">
                  Contact
                </Link>
              </nav>

              <div className="flex flex-col gap-3 mt-4">
                <button className="bg-gray-100 px-4 py-2 rounded-lg">
                  Search
                </button>

                <button className="relative bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                  <FaShoppingCart />
                  Cart
                  <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartItem.length}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="hidden md:flex gap-3">
          <button className="bg-gray-100 px-4 py-2 rounded-lg">Search</button>

          <button className="relative bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
            <FaShoppingCart />
            Cart
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartItem.length}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
