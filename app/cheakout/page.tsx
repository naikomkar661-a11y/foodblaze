"use client";

import { useEffect, useState } from "react";
import { getCart } from "@/lib/cart";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [address, setAddress] = useState("");
  const router = useRouter();

  useEffect(() => {
    setCart(getCart());
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = () => {
    if (!address) {
      alert("Please enter address");
      return;
    }

    alert("Order placed successfully 🎉");

    localStorage.removeItem("cart"); // clear cart

    router.push("/"); // home pe bhej
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">

      <div className="bg-white p-6 rounded-xl shadow w-full max-w-lg">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Checkout
        </h1>

        {/* CART ITEMS */}
        <div className="mb-6">
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between mb-2">
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        {/* TOTAL */}
        <h2 className="text-xl font-semibold mb-4">
          Total: ₹{total}
        </h2>

        {/* ADDRESS */}
        <textarea
          placeholder="Enter delivery address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full border p-3 rounded mb-4"
        />

        {/* PAYMENT (dummy) */}
        <select className="w-full border p-3 rounded mb-4">
          <option>Cash on Delivery</option>
          <option>UPI</option>
          <option>Card</option>
        </select>

        {/* BUTTON */}
        <button
          onClick={placeOrder}
          className="w-full bg-green-500 text-white py-3 rounded-lg"
        >
          Place Order
        </button>

      </div>

    </div>
  );
}