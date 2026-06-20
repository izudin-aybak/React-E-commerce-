

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-4 gap-8">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              ShopHub
            </h2>

            <p className="text-gray-400">
              Your trusted destination for electronics,
              gadgets and accessories.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Home</li>
              <li>About</li>
              <li>Shop</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-3">Categories</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Phones</li>
              <li>Laptops</li>
              <li>Gaming</li>
              <li>Accessories</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-3">Contact</h3>
            <p className="text-gray-400">
              support@shophub.com
            </p>
            <p className="text-gray-400">
              +252 61 3990829
            </p>
          </div>

        </div>

        <hr className="my-8 border-gray-700" />

        <p className="text-center text-gray-500">
          © 2026 ShopHub. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;