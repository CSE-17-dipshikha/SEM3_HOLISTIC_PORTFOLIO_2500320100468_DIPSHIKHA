import React, { useState } from "react";
import "./App.css";

import { PRODUCTS } from "./data/products";

export default function App() {
  const [page, setPage] = useState("home"); // home | login | cart | checkout | product
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (id) => setCart(cart.filter((i) => i.id !== id));

  const login = (e) => {
    e.preventDefault();
    setUser({ name: "Customer" });
    setPage("home");
  };

  const logout = () => {
    setUser(null);
    setPage("home");
  };

  const filteredProducts = PRODUCTS.filter((p) => {
    return (
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <h2 onClick={() => setPage("home")}>ðŸ›’ Amazon Clone</h2>

        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Fashion">Fashion</option>
        </select>

        <div className="nav-right">
          <button onClick={() => setPage("cart")}>Cart ({cart.length})</button>
          <button onClick={() => setPage("checkout")}>Checkout</button>
          <button onClick={() => setPage("login")}>{user ? user.name : "Login"}</button>
          {user && <button onClick={logout}>Logout</button>}
        </div>
      </header>

      {/* LOGIN PAGE */}
      {page === "login" && (
        <div className="center">
          <h2>Login</h2>
          <form onSubmit={login} className="form">
            <input placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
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

          <div className="products">
            {filteredProducts.map((p) => (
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
                <p>â­ {p.rating}</p>
                <p>â‚¹{p.price}</p>
                <button onClick={() => addToCart(p)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* PRODUCT PAGE */}
      {page === "product" && selectedProduct && (
        <div className="center">
          <img src={selectedProduct.image} alt="" />
          <h2>{selectedProduct.name}</h2>
          <p>â­ {selectedProduct.rating}</p>
          <p>â‚¹{selectedProduct.price}</p>
          <button onClick={() => addToCart(selectedProduct)}>Add to Cart</button>
          <button onClick={() => setPage("home")}>Back</button>
        </div>
      )}

      {/* CART PAGE */}
      {page === "cart" && (
        <div className="center">
          <h2>Your Cart</h2>
          {cart.length === 0 ? (
            <p>Cart is empty</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <p>{item.name} - â‚¹{item.price}</p>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))
          )}
        </div>
      )}

      {/* CHECKOUT PAGE */}
      {page === "checkout" && (
        <div className="center">
          <h2>Checkout</h2>
          <p>Total Items: {cart.length}</p>
          <h3>Total Price: â‚¹{totalPrice}</h3>
          <button onClick={() => alert("Order Placed Successfully!")}>Place Order</button>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <p>Â© 2026 Amazon Clone | React Final Project</p>
      </footer>

    </div>
  );
}
