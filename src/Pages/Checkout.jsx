const Checkout = ({ cartItems, total }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-8 rounded shadow w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4">Order Summary 🧾</h1>

        {cartItems.map((item) => (
          <p key={item.id}>
            {item.name} × {item.quantity}
          </p>
        ))}

        <h2 className="text-xl font-bold mt-4">
          Total: ₹{total}
        </h2>

        <button
          className="mt-6 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
        >
          Confirm Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;