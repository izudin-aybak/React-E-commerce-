// src/pages/About.jsx

import Footer from "../components/Footer";

function About() {
  return (
    <>
      <div className="pt-20">

        {/* Hero */}
        <section className="bg-blue-600 text-white py-32">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-6xl font-bold mb-6">
              About ShopHub
            </h1>

            <p className="text-xl">
              Your trusted destination for modern electronics.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">

            <h2 className="text-4xl font-bold mb-8">
              Our Story
            </h2>

            <p className="text-gray-600 text-lg leading-8">
              ShopHub started with a simple mission:
              to provide quality electronics at affordable prices.
              From smartphones and laptops to gaming accessories,
              we bring the latest technology to customers worldwide.
            </p>

          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

            <div className="bg-white p-8 rounded-xl shadow">
              <h3 className="text-3xl font-bold mb-4">
                Our Mission
              </h3>

              <p className="text-gray-600">
                To make technology accessible to everyone through
                excellent products and customer service.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow">
              <h3 className="text-3xl font-bold mb-4">
                Our Vision
              </h3>

              <p className="text-gray-600">
                To become one of the most trusted electronics
                stores in the world.
              </p>
            </div>

          </div>
        </section>

        {/* Team */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center mb-12">
              Meet Our Team
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="bg-white shadow rounded-xl p-6 text-center">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt=""
                  className="w-32 h-32 rounded-full mx-auto mb-4"
                />

                <h3 className="font-bold text-xl">
                  Ahmed Hassan
                </h3>

                <p className="text-gray-500">
                  CEO & Founder
                </p>
              </div>

              <div className="bg-white shadow rounded-xl p-6 text-center">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt=""
                  className="w-32 h-32 rounded-full mx-auto mb-4"
                />

                <h3 className="font-bold text-xl">
                  Fatima Ali
                </h3>

                <p className="text-gray-500">
                  Marketing Manager
                </p>
              </div>

              <div className="bg-white shadow rounded-xl p-6 text-center">
                <img
                  src="https://randomuser.me/api/portraits/men/12.jpg"
                  alt=""
                  className="w-32 h-32 rounded-full mx-auto mb-4"
                />

                <h3 className="font-bold text-xl">
                  Mohamed Noor
                </h3>

                <p className="text-gray-500">
                  Product Manager
                </p>
              </div>

            </div>

          </div>
        </section>

      </div>

      <Footer />
    </>
  );
}

export default About;