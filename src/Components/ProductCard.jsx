import { useParams, Link } from "react-router-dom";
import { useState } from "react";

const ProductDetails = ({ products, addToCart }) => {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <h2 className="p-8">Product Not Found</h2>;
  }

  return (
    <div className="p-8 max-w-4xl mx-auto grid md:grid-cols-2 gap-8">

      <img
        src={product.images ? product.images[0] : product.image}
        alt={product.name}
        className="w-full rounded-lg shadow-lg"
      />

      <div>
        <h1 className="text-3xl font-bold">
          {product.name}
        </h1>

    
        <div className="flex mt-2">
          {[1,2,3,4,5].map((star) => (
            <span
              key={star}
              className={`text-xl ${
                star <= product.rating
                  ? "text-yellow-400"
                  : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}
        </div>

        <p className="text-gray-600 mt-4">
          {product.description}
        </p>

        <p className="text-2xl text-green-600 font-bold mt-4">
          ₹ {product.price}
        </p>

        <div className="flex items-center gap-4 mt-4">
          <button
            onClick={() =>
              setQuantity(quantity > 1 ? quantity - 1 : 1)
            }
            className="bg-gray-300 px-4 py-2 rounded"
          >
            -
          </button>

          <span className="text-lg font-bold">
            {quantity}
          </span>

          <button
            onClick={() => setQuantity(quantity + 1)}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            +
          </button>
        </div>

        <button
          onClick={() =>
            addToCart(product, quantity)
          }
          className="mt-6 bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition"
        >
          Add to Cart 🛒
        </button>

        <Link to="/">
          <button className="ml-4 mt-6 bg-black text-white px-6 py-3 rounded-lg">
            Back
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ProductDetails;