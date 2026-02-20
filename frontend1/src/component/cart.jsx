import React, { useEffect, useState } from "react";

function Cart({ token }) {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    const res = await fetch("http://localhost:5000/api/cart", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setCart(data);
  };

  const removeFromCart = async (id) => {
    const res = await fetch(`http://localhost:5000/api/cart/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setCart(data.cart);
    alert(data.message);
  };

  useEffect(() => { loadCart(); }, []);

  return (
    <div>
      <h2>Cart</h2>
      {cart.length === 0 ? <p>Cart is empty</p> :
        cart.map(p => (
          <div key={p.id}>
            {p.name} - ${p.price} <button onClick={() => removeFromCart(p.id)}>Remove</button>
          </div>
        ))
      }
      <button onClick={loadCart}>Refresh Cart</button>
    </div>
  );
}

export default Cart;