// src/Storefront.jsx
import React from "react";
import { products } from "./Products";

const Storefront = () => {
  return (
    <div className="p-8 grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
      {products.map((item) => (
        <div key={item.id} className="bg-white shadow-lg rounded-2xl p-4 hover:scale-105 transition-transform duration-300">
          <img src={item.image} alt={item.name} className="w-full h-64 object-contain rounded-xl" />
          <h2 className="text-xl font-semibold mt-3">{item.name}</h2>
          <p className="text-gray-500">{item.category}</p>
          <p className="text-blue-600 font-bold mt-2">{item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Storefront;
