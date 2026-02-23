import { useParams } from "react-router-dom";
import { useState } from "react";

function ProductDetails({ products, addToCart }) {
  const { id } = useParams();

  const product = products?.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [currentImage, setCurrentImage] = useState(0);

  if (!product) {
    return <h2 className="p-8 text-xl">Product not found</h2>;
  }

  const totalPrice = product.price * quantity;

  return (
    <div className="p-8 max-w-6xl mx-auto">

      <div className="flex flex-col md:flex-row gap-10">

       
        <div className="flex-1">

          <div className="relative group">
            <img
              src={product.images[currentImage]}
              alt={product.name}
              className="w-full rounded-2xl shadow-xl transition duration-300"
            />
          </div>

   
          <div className="flex gap-3 mt-4">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="thumb"
                onClick={() => setCurrentImage(index)}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 
                ${currentImage === index ? "border-orange-500" : "border-transparent"}`}
              />
            ))}
          </div>

        </div>

      
        <div className="flex-1">

          <h2 className="text-3xl font-bold">
            {product.name}
          </h2>

          <p className="text-yellow-500 mt-2">
            ⭐ {product.rating}
          </p>

          <p className="text-2xl font-bold text-orange-600 mt-3">
            ₹ {product.price}
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            {product.description}
          </p>

          
          <div className="mt-6 flex items-center gap-4">

            <div className="flex items-center border rounded-lg overflow-hidden">
              <button
                onClick={() =>
                  setQuantity(quantity > 1 ? quantity - 1 : 1)
                }
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200"
              >
                -
              </button>

              <span className="px-6 font-semibold">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200"
              >
                +
              </button>
            </div>

            <p className="text-lg font-semibold">
              Total: ₹ {totalPrice}
            </p>

          </div>

          
          <button
            onClick={() => addToCart(product, quantity)}
            className="mt-6 w-full bg-orange-500 hover:bg-orange-600 
                       text-white py-3 rounded-xl text-lg 
                       shadow-md hover:shadow-xl 
                       transition-all duration-300"
          >
            Add {quantity} to Cart
          </button>

        </div>

      </div>
    </div>
  );
}

export default ProductDetails;
