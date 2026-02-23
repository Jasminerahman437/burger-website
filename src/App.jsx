import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import ProductDetails from "./Pages/ProductDetails";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

function App() {

  const products = [
    {

      id: 1,
      name: "Beef Double Patty Burger",
      price: 250,
      images: [
        "https://thumbs.dreamstime.com/b/gourmet-double-cheeseburger-featuring-two-thick-juicy-beef-patties-stacked-layers-melted-cheddar-cheese-crispy-bacon-365114536.jpg",
        "https://recipes.net/wp-content/uploads/2023/05/hardees-double-cheeseburger-recipe_d48b79ef43b714e98a3ad95a7ab9e12e-768x768.jpeg",
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=60",
        "https://tse3.mm.bing.net/th/id/OIP.6GDUyJEo3kFj3RoLYL5ycAHaE8?pid=Api&P=0&h=180",
      ],
      description: "Juicy double beef patties with melted cheese and fresh toppings.",
      rating: 4.5,

    },
    {

      id: 2,
      name: "Beef Burger",
      price: 175,
      images: [
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=500&q=60",
        "https://www.cavendishfarms.com/globalassets/for-your-home/recipes/burger--fries.jpg", 
        "https://static.vecteezy.com/system/resources/previews/030/761/882/large_2x/close-up-beef-burger-on-dark-background-juicy-flavorful-and-perfectly-grilled-this-beef-burger-will-satisfy-your-cravings-indulge-in-the-delicious-combination-of-tender-beef-patty-melted-cheese-photo.jpg",
        "https://www.img-ikyu.com/contents/dg/yahoo_contents/kanko/category/0306009.jpg",
      ],
      description: "A classic beef patty layered with cheese and crisp veggies.",
      rating: 4.2,

    },
    {

      id: 3,
      name: "Zinger Chicken Burger",
      price: 299,
      images: [
        "https://wallpaperaccess.com/full/1727430.jpg",
        "https://images.ctfassets.net/0p42pznmbeec/omYKvoXI7HuOgqyKpmqDF/e904eab2c2215c630db827fb4bc28ac1/61770_Kfc_-_zinger_burger_1200x900.jpg",
        "https://cdn.images.express.co.uk/img/dynamic/14/590x/zinger-burger-1275472.jpg",
        "https://images.ctfassets.net/crbk84xktnsl/1mOxpktfM6BIitdLWE7HxQ/e3c7acb685fa3082e741c6bc56ed04f9/Zinger_Bacon___Cheese_Burger.png",
      ],
      description: "Crunchy outside,juicy inside-the perfect zinger delight.",
      rating: 4.6,

    },
  ];

  const [cartItems, setCartItems] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn);
  }, [isLoggedIn]);

  const addToCart = (product, quantity = 1) => {
    const existingProduct = cartItems.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity }]);
    }
  };

  const decreaseQuantity = (id) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

 
  const ProtectedRoute = ({ children }) => {
    return isLoggedIn ? children : <Navigate to="/login" />;
  };

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">

        <Navbar
          search={search}
          setSearch={setSearch}
          isLoggedIn={isLoggedIn}
          handleLogout={() => setIsLoggedIn(false)}
          cart={cartItems}
        />

        <div className="flex-grow">
          <Routes>

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home
                    products={products}
                    addToCart={addToCart}
                    search={search}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/product/:id"
              element={
                <ProtectedRoute>
                  <ProductDetails
                    products={products}
                    addToCart={addToCart}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart
                    cartItems={cartItems}
                    addToCart={addToCart}
                    decreaseQuantity={decreaseQuantity}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/login"
              element={<Login setIsLoggedIn={setIsLoggedIn} />}
            />

          </Routes>
        </div>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
