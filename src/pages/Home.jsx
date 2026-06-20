import Footer from "../components/Footer";
import products from "../data/Products";

function Home() {
  return (
    <>
      <div className="pt-20">

        {/* HERO SECTION */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

            <div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Latest Electronics at the Best Prices
              </h1>

              <p className="text-lg mb-8">
                Discover smartphones, laptops, gaming gear and
                accessories from top brands.
              </p>

              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100">
                Shop Now
              </button>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"
                alt="hero"
                className="rounded-2xl shadow-2xl"
              />
            </div>

          </div>
        </section>

        {/* CATEGORIES */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center mb-12">
              Shop By Category
            </h2>

            <div className="grid md:grid-cols-4 gap-6">

              <div className="bg-white p-10 rounded-xl shadow text-center">
                <h3 className="text-2xl font-bold">📱</h3>
                <p className="mt-3 font-medium">Smartphones</p>
              </div>

              <div className="bg-white p-10 rounded-xl shadow text-center">
                <h3 className="text-2xl font-bold">💻</h3>
                <p className="mt-3 font-medium">Laptops</p>
              </div>

              <div className="bg-white p-10 rounded-xl shadow text-center">
                <h3 className="text-2xl font-bold">🎮</h3>
                <p className="mt-3 font-medium">Gaming</p>
              </div>

              <div className="bg-white p-10 rounded-xl shadow text-center">
                <h3 className="text-2xl font-bold">⌚</h3>
                <p className="mt-3 font-medium">Accessories</p>
              </div>

            </div>

          </div>
        </section>

        {/* FEATURED PRODUCTS */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center mb-12">
              Featured Products
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-64 w-full object-cover"
                  />

                  <div className="p-5">
                    <h3 className="text-xl font-bold">
                      {product.name}
                    </h3>

                    <p className="text-blue-600 font-bold text-lg mt-2">
                      ${product.price}
                    </p>

                    <button className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg">
                      Add To Cart
                    </button>
                  </div>
                </div>
              ))}

            </div>

          </div>
        </section>

        {/* SPECIAL OFFERS */}
        <section className="py-20 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center mb-12">
              Special Offers
            </h2>

            <div className="grid md:grid-cols-2 gap-8">

              <div className="bg-white text-black p-10 rounded-xl">
                <h3 className="text-3xl font-bold mb-3">
                  Summer Sale
                </h3>

                <p className="mb-5">
                  Up to 50% OFF on selected products.
                </p>

                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
                  View Deals
                </button>
              </div>

              <div className="bg-white text-black p-10 rounded-xl">
                <h3 className="text-3xl font-bold mb-3">
                  Laptop Week
                </h3>

                <p className="mb-5">
                  Save up to $300 on premium laptops.
                </p>

                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
                  Shop Laptops
                </button>
              </div>

            </div>

          </div>
        </section>

        {/* REVIEWS */}
        <section className="py-20 ">
          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center mb-12">
              Customer Reviews
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="bg-white p-6 rounded-xl shadow">
                <p>
                  "Amazing products and very fast delivery!"
                </p>
                <h4 className="mt-4 font-bold">
                  Ahmed
                </h4>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <p>
                  "Best electronics store I've used."
                </p>
                <h4 className="mt-4 font-bold">
                  Fatima
                </h4>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <p>
                  "Excellent customer service and prices."
                </p>
                <h4 className="mt-4 font-bold">
                  Hassan
                </h4>
              </div>

            </div>

          </div>
        </section>

      </div>

      <Footer />
    </>
  );
}

export default Home;