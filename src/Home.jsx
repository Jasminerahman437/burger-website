import { Link } from "react-router-dom";

const Home = ({ products, addToCart, search }) => {

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16">

        <div className="md:w-1/2">
          <h1 className="text-4xl font-bold mb-4">
            Taste the difference in every bite 🍔
          </h1>
          <p className="text-gray-600">
            Freshly prepared burgers with premium ingredients.
            Bursting with bold flavors, stacked with juicy perfection,and made to
            satisfy every craving.
          </p>
        </div>

        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://img.freepik.com/premium-photo/grill-burger-realistic-3d-burgers-falling-air-grilled-meat-collection-ultra-realistic-icon-falling-flying-detailed-angle-view-food-photo-burger-composition_1028938-132510.jpg?w=1060"
            alt="Burger"
            className="w-80 md:w-96 rounded-2xl shadow-xl"
          />
        </div>

      </section>

   
      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="border p-4 rounded shadow hover:shadow-lg transition bg-white"
            >
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded mb-3"
                />
                <h2 className="text-xl font-semibold">
                  {product.name}
                </h2>
              </Link>

              <p className="text-orange-500 font-bold">
                ₹{product.price}
              </p>

              <p className="text-gray-600 mt-2">
                {product.description}
              </p>

              <p className="text-yellow-500 font-medium">
                ⭐ {product.rating}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="mt-3 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded w-full"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Home;

