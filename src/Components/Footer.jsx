const Footer = () => {              
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        
       
        <div>
          <h2 className="text-2xl font-bold text-yellow-400">
            Big bite Burgers 🍔
          </h2>
          <p className="mt-4 text-gray-400">
            Serving happiness with every bite.
            Fresh ingredients, bold flavors, and
            unbeatable taste.
          </p>
        </div>

      
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="mt-4 text-white text-lg">
            <li>Home</li>
            <li>Menu</li>
            <li>Cart</li>
            <li>Login</li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-400">📍 Kerala, India</p>
          <p className="text-gray-400">📞 +91 8111887116</p>
          <p className="text-gray-400">✉ support@bigbite.com</p>
        </div>

      </div>

      <div className="bg-gray-800 text-center py-4 text-gray-400">
        © 2026 Big Bite Burgers. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;








