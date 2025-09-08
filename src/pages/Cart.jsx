import { useEffect, useState } from "react";
import { getCurrentUser } from "../utils/auth";
import { getCart, removeFromCart } from "../utils/cart";

export default function Cart({ setCartCount }) {
  const user = getCurrentUser();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (user) {
      setCart(getCart(user.email));
    }
  }, []);

  const handleRemove = (index) => {
    removeFromCart(user.email, index);
    const updated = getCart(user.email);
    setCart(updated);
    setCartCount(updated.length);
  };

  return (
    <div className="container mt-5">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <ul className="list-group">
          {cart.map((item, i) => (
            <li
              key={i}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {item.name} - ₹{item.price}
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleRemove(i)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
