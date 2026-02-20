import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

function App() {
  const [token, setToken] = useState("");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const login = async () => {
    const res = await axios.post(`${API}/login`, {
      username: "test",
      password: "1234"
    });
    setToken(res.data.token);
  };

  const getProducts = async () => {
    const res = await axios.get(`${API}/products`);
    setProducts(res.data);
  };

  const addToCart = async (id) => {
    await axios.post(`${API}/cart/${id}`, {}, {
      headers: { Authorization: token }
    });
    alert("Added!");
  };

  const getCart = async () => {
    const res = await axios.get(`${API}/cart`, {
      headers: { Authorization: token }
    });
    setCart(res.data);
  };

  return (
    <div>
      <h1>E-Commerce App</h1>
      <button onClick={login}>Login</button>
      <button onClick={getProducts}>Load Products</button>
      <button onClick={getCart}>View Cart</button>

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