const Card = ({ item, addToCart }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
      
    
      <div className="relative overflow-hidden">
        
        
        <span className="absolute top-3 left-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full z-10 shadow">
          {item.discount}% OFF
        </span>

        <img
          src={item.img}
          alt={item.name}
          className="h-52 w-full object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

    
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          {item.name}
        </h3>

        
        <div className="text-yellow-400 text-sm mb-2">
          ⭐⭐⭐⭐☆
        </div>

      
        <div className="flex items-center gap-2">
          <p className="text-orange-600 font-bold text-xl">
            ₹{item.price}
          </p>
        </div>

        <button
          onClick={addToCart}
          className="mt-4 w-full bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all duration-200 text-white py-2 rounded-xl font-medium"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Card;
