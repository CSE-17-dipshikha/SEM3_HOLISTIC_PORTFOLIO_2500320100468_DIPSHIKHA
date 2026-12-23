import React, { useState } from "react";
import "./App.css";
import { PRODUCTS } from "./data/products";

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // ADD TO CART
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    alert("Product added to cart!");
  };

  // REMOVE FROM CART
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // LOGIN
  const login = (e) => {
    e.preventDefault();
    setUser({ name: "Customer" });
    setPage("home");
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    setPage("home");
  };

  // SEARCH AND CATEGORY FILTER
  const normalizedSearch = search.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory =
      category === "All" || p.category === category;

    const matchesSearch =
      p.name.toLowerCase().includes(normalizedSearch) ||
      p.category.toLowerCase().includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  // TOTAL PRICE
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <h2 onClick={() => setPage("home")}>
          🛒 Amazon Clone
        </h2>

        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Fashion">Fashion</option>
        </select>

        <div className="nav-right">
          <button onClick={() => setPage("cart")}>
            Cart ({cart.length})
          </button>

          <button onClick={() => setPage("checkout")}>
            Checkout
          </button>

          <button onClick={() => setPage("login")}>
            {user ? user.name : "Login"}
          </button>

          {user && (
            <button onClick={logout}>
              Logout
            </button>
          )}
        </div>
      </header>

      {/* LOGIN PAGE */}
      {page === "login" && (
        <div className="center">
          <h2>Login</h2>

          <form onSubmit={login} className="form">
            <input
              type="email"
              placeholder="Email"
              required
            />

            <input
              type="password"
              placeholder="Password"
              required
            />

            <button type="submit">
              Login
            </button>
          </form>
        </div>
      )}

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          <div className="hero">
            <h1>Welcome to Amazon Clone</h1>
            <p>Best deals on electronics, fashion & more</p>
          </div>

          <div className="products-section">

            <p className="results-count">
              {filteredProducts.length} products found
            </p>

            <div className="products">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <div className="card" key={p.id}>

                    <img
                      src={p.image}
                      alt={p.name}
                      onClick={() => {
                        setSelectedProduct(p);
                        setPage("product");
                      }}
                    />

                    <h3>{p.name}</h3>

                    <p>⭐ {p.rating}</p>

                    <p>₹{p.price}</p>

                    <button onClick={() => addToCart(p)}>
                      Add to Cart
                    </button>

                  </div>
                ))
              ) : (
                <p className="no-results">
                  No products found. Try another search.
                </p>
              )}
            </div>
          </div>
        </>
      )}

      {/* PRODUCT PAGE */}
      {page === "product" && selectedProduct && (
        <div className="center">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
          />

          <h2>{selectedProduct.name}</h2>

          <p>⭐ {selectedProduct.rating}</p>

          <p>₹{selectedProduct.price}</p>

          <button onClick={() => addToCart(selectedProduct)}>
            Add to Cart
          </button>

          <button onClick={() => setPage("home")}>
            Back
          </button>
        </div>
      )}

      {/* CART PAGE */}
      {page === "cart" && (
        <div className="center">
          <h2>Your Cart</h2>

          {cart.length === 0 ? (
            <p>Cart is empty</p>
          ) : (
            cart.map((item, index) => (
              <div key={`${item.id}-${index}`} className="cart-item">

                <p>
                  {item.name} - ₹{item.price}
                </p>

                <button onClick={() => removeFromCart(index)}>
                  Remove
                </button>

              </div>
            ))
          )}

          <h3>Total Price: ₹{totalPrice}</h3>
        </div>
      )}

      {/* CHECKOUT PAGE */}
      {page === "checkout" && (
        <div className="center">
          <h2>Checkout</h2>

          <p>Total Items: {cart.length}</p>

          <h3>Total Price: ₹{totalPrice}</h3>

          <button
            onClick={() => {
              if (cart.length === 0) {
                alert("Your cart is empty!");
              } else {
                alert("Order Placed Successfully!");
                setCart([]);
                setPage("home");
              }
            }}
          >
            Place Order
          </button>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Amazon Clone | React Final Project</p>
      </footer>

    </div>
  );
}