import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const register = async () => {
    await axios.post(`${API}/register`, { username, password });
    alert("Registered successfully!");
  };

  const login = async () => {
    const res = await axios.post(`${API}/login`, { username, password });
    setToken(res.data.token);
    alert("Login successful!");
  };

  const loadProducts = async () => {
    const res = await axios.get(`${API}/products`);
    setProducts(res.data);
  };

  const addToCart = async (id) => {
    await axios.post(`${API}/cart/${id}`, {}, {
      headers: { Authorization: token }
    });
    alert("Added to cart");
  };

  const loadCart = async () => {
    const res = await axios.get(`${API}/cart`, {
      headers: { Authorization: token }
    });
    setCart(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Minimal E-Commerce App</h1>

      <h2>Register / Login</h2>
      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={register}>Register</button>
      <button onClick={login}>Login</button>

      <hr />

      <button onClick={loadProducts}>Load Products</button>
      <button onClick={loadCart}>View Cart</button>

      <h2>Products</h2>
      {products.map(p => (
        <div key={p.id}>
          {p.name} - ${p.price}
          <button onClick={() => addToCart(p.id)}>Add</button>
        </div>
      ))}

      <h2>Cart</h2>
      {cart.map((item, index) => (
        <div key={index}>Product ID: {item}</div>
      ))}
    </div>
  );
}

export default App;