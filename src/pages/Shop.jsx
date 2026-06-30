import React from "react";
import { useState } from "react";
import Footer from "../components/Footer";
import product from "../data/Products";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/Reducer";


function Shop() {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch()

  const filteredProducts = product.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <div className="pt-20">
        {/* HERO */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-32">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-6xl font-bold mb-6">Shop Electronics</h1>

            <p className="text-xl">
              Discover the latest gadgets and accessories.
            </p>
          </div>
        </section>

        {/* SEARCH */}
        <section className="py-10 bg-gray-100">
          <div className="max-w-4xl mx-auto flex items-center bg-white rounded-xl shadow-md overflow-hidden">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 p-4 outline-none"
            />

            <button className="bg-blue-600 text-white px-6 py-4 hover:bg-blue-700">
              <FaSearch />
            </button>
          </div>
        </section>

        {/* FILTERS */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-4 justify-center">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
              Phones
            </button>

            <button className="bg-gray-200 px-6 py-2 rounded-lg">
              Laptops
            </button>

            <button className="bg-gray-200 px-6 py-2 rounded-lg">
              Tablets
            </button>

            <button className="bg-gray-200 px-6 py-2 rounded-lg">Gaming</button>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-12">Products</h2>

            <div className="grid md:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl duration-300"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />

                  <div className="p-5">
                    <h3 className="text-xl font-bold">{product.name}</h3>

                    <p className="text-blue-600 font-bold text-lg mt-2">
                      ${product.price}
                    </p>

                    <button
                      onClick={() => dispatch(addToCart(product))}
                      className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                    >
                    Add To Cart
                  </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Shop;
