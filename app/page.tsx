"use client";

import Image from "next/image";
import Link from "next/link";

const restaurants = [
  {
    id: "1",
    name: "Pizza Palace",
    category: "Italian • Fast Food",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
  },
  {
    id: "2",
    name: "Spice Garden",
    category: "Indian • Veg",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
  },
  {
    id: "3",
    name: "Burger Hub",
    category: "Burgers • Snacks",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      {/* HEADER */}
      <div className="bg-red-500 text-white w-full">
        <div className="flex items-center px-6 py-4 w-full">
          <h1 className="text-2xl font-bold">FoodBlaze</h1>

          <div className="ml-auto flex gap-6 items-center text-lg font-normal">
            <Link href="/login" className="hover:underline">
              Login
            </Link>

            <Link
              href="/cart"
              className="bg-white text-red-500 px-4 py-1 rounded-lg"
            >
              Cart
            </Link>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col items-center mt-12">
        <h1 className="text-3xl font-semibold">
          Discover the best food near you
        </h1>

        <p className="text-gray-600 mt-2">
          Order from restaurants in your area
        </p>

        <input
          type="text"
          placeholder="Search your area..."
          className="mt-6 px-6 py-3 w-80 rounded-lg border border-gray-300"
        />
      </div>

      {/* Restaurant Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-10">

        {restaurants.map((res) => (
          <Link href={`/restaurant/${res.id}`} key={res.id}>
            <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 cursor-pointer">

              {/* ✅ FINAL IMAGE FIX */}
              <div className="flex justify-center">
                <Image
                  src={res.image}
                  alt={res.name}
                  width={100}
                  height={70}
                  className="object-cover rounded-lg"
                />
              </div>

              {/* TEXT */}
              <div className="mt-4 text-center">
                <h2 className="text-lg font-bold">{res.name}</h2>
                <p className="text-gray-600 text-sm">{res.category}</p>
              </div>

            </div>
          </Link>
        ))}

      </div>

    </main>
  );
}