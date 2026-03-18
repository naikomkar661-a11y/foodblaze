"use client";

import { useState } from "react";

const menu = [
  { id: 1, name: "Chicken Schezwan Fried Rice", price: 199, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d" },
  { id: 2, name: "Veg Momos", price: 139, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c" },
  { id: 3, name: "Paneer Roll", price: 149, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950" },
  { id: 4, name: "Chicken Biryani", price: 249, image: "https://images.unsplash.com/photo-1563379091339-03246963d51a" },
  { id: 5, name: "Paneer Butter Masala", price: 219, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a" },
  { id: 6, name: "Masala Dosa", price: 129, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0" },
  { id: 7, name: "Cheese Pizza", price: 299, image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },
  { id: 8, name: "Veg Burger", price: 119, image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
  { id: 9, name: "French Fries", price: 99, image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5" },
  { id: 10, name: "Chole Bhature", price: 149, image: "https://images.unsplash.com/photo-1625944525533-473f1d3b4a2c" },
  { id: 11, name: "Pav Bhaji", price: 139, image: "https://images.unsplash.com/photo-1601050690117-64b6d5d6c6f0" },
  { id: 12, name: "Tandoori Chicken", price: 349, image: "https://images.unsplash.com/photo-1604908554028-3d56c8a0c8a5" },
  { id: 13, name: "Cold Coffee", price: 89, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
  { id: 14, name: "Chocolate Shake", price: 109, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699" },
  { id: 15, name: "Ice Cream Sundae", price: 129, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
];

export default function RestaurantPage() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = (item: any) => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const updatedCart = [...existingCart, item];
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartCount(updatedCart.length);
    alert("Item added to cart ✅");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", padding: "20px" }}>

      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <h1>Restaurant Menu</h1>

        <a
          href="/cart"
          style={{
            background: "green",
            color: "white",
            padding: "8px 16px",
            borderRadius: "8px",
          }}
        >
          Cart ({cartCount})
        </a>
      </div>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >

        {menu.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              borderRadius: "16px",
              border: "1px solid #ddd",
              padding: "20px",
              height: "350px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              justifyContent: "space-between",
            }}
          >

            {/* IMAGE */}
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "120px",
                height: "90px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            {/* TEXT */}
            <div>
              <h2>{item.name}</h2>
              <p>₹{item.price}</p>
            </div>

            {/* BUTTON */}
            <button
              onClick={() => addToCart(item)}
              style={{
                background: "green",
                color: "white",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
              }}
            >
              ADD
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}