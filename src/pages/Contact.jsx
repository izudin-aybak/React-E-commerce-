// src/pages/Contact.jsx

import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <div className="pt-20">

        {/* Hero */}
        <section className="bg-blue-600 text-white py-32 text-center">
          <h1 className="text-6xl font-bold mb-4">
            Contact Us
          </h1>

          <p className="text-xl">
            We'd love to hear from you.
          </p>
        </section>

        {/* Contact Form */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6">

            <div className="bg-white shadow-lg rounded-xl p-8">

              <h2 className="text-3xl font-bold mb-6">
                Send Us a Message
              </h2>

              <form className="space-y-4">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border p-3 rounded-lg"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border p-3 rounded-lg"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full border p-3 rounded-lg"
                ></textarea>

                <button
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>
        </section>

        {/* Company Info */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-xl shadow">
              <h3 className="font-bold text-xl mb-3">
                Email
              </h3>

              <p>support@shophub.com</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow">
              <h3 className="font-bold text-xl mb-3">
                Phone
              </h3>

              <p>+252 61 1234567</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow">
              <h3 className="font-bold text-xl mb-3">
                Address
              </h3>

              <p>Mogadishu, Somalia</p>
            </div>

          </div>
        </section>

        {/* FAQ */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">

              <div className="bg-white shadow p-6 rounded-xl">
                <h3 className="font-bold">
                  How long does delivery take?
                </h3>

                <p className="text-gray-600 mt-2">
                  Usually between 2-5 business days.
                </p>
              </div>

              <div className="bg-white shadow p-6 rounded-xl">
                <h3 className="font-bold">
                  Do you offer refunds?
                </h3>

                <p className="text-gray-600 mt-2">
                  Yes, within 30 days of purchase.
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

export default Contact;