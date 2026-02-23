import { Link } from "react-router-dom";

const Navbar = ({ search, setSearch, isLoggedIn, handleLogout, cart = [] }) => {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">

      
      <h1 className="text-2xl font-bold text-orange-500 tracking-wide">
        Big Bite Burgers
      </h1>

      <div className="flex items-center gap-6">

       
        <Link 
          to="/" 
          className="hover:text-orange-500 transition font-medium"
        >
          Home
        </Link>

        
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
        />

       
        <div className="relative">
          <Link 
            to="/cart" 
            className="hover:text-orange-500 transition font-medium"
          >
            🛒 Cart
          </Link>

          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 
                             bg-red-500 text-white 
                             text-xs w-5 h-5 
                             flex items-center justify-center 
                             rounded-full font-semibold">
              {cart.length}
            </span>
          )}
        </div>


        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-green-500 text-white px-4 py-1 rounded-lg hover:bg-green-600 transition"
          >
            Login
          </Link>
        )}

      </div>
    </nav>
  );
};

export default Navbar;