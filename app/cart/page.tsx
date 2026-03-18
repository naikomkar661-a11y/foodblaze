"use client";

import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
  }, []);

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              className="bg-white p-4 mb-4 rounded-lg shadow flex justify-between"
            >
              <p>{item.name}</p>
              <p>₹{item.price}</p>
            </div>
          ))}

          <div className="mt-6 font-bold text-lg">
            Total: ₹{getTotal()}
          </div>
        </>
      )}
    </div>
  );
}