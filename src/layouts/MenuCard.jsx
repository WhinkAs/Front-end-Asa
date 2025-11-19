import React from "react";
import { useCart } from "../context/CartContext";

const MenuCard = ({ img, title, price, recommended}) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden w-60">
      <img src={img} alt={title} className="w-full h-40 object-cover" />

        {recommended && (
  <span className="absolute top-2 left-23 bg-amber-500 text-white px-2 py-1 text-xs rounded-md shadow">
    Recommended
  </span>
)}


      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-gray-600">Rp {price.toLocaleString()}</p>
        <button
          onClick={() => addToCart({ title, price, quantity: 1 })}
          className="mt-3 bg-brightColor text-white px-4 py-2 rounded-lg hover:bg-opacity-80"
        >
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
