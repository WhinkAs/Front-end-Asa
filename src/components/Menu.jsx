// src/components/Menu.jsx
import React, { useState } from "react";
import img1 from "../assets/img/menu1.jpg";
import img2 from "../assets/img/menu2.jpg";
import img3 from "../assets/img/menu3.jpg";
import img4 from "../assets/img/menu4.jpg";
import img5 from "../assets/img/menu5.jpg";
import img6 from "../assets/img/menu6.jpg";
import MenuCard from "../layouts/MenuCard";
import food1 from "../assets/img/croissant1.jpeg";
import food2 from "../assets/img/Sandwich.jpg";
import food3 from "../assets/img/Donat.jpeg";
import food4 from "../assets/img/Muffin Coklat.jpg";
import food5 from "../assets/img/Roti Bakar.jpeg";
import food6 from "../assets/img/Kue Keju.jpeg";
import matcha1 from "../assets/img/matchahot.webp";
import matcha2 from "../assets/img/matchalatte.webp";
import matcha3 from "../assets/img/matchafrapuccino.webp";
import matcha4 from "../assets/img/Matcha Espresso Fusion.webp";
import matcha5 from "../assets/img/Matcha Vanilla Latte.webp";
import matcha6 from "../assets/img/Matcha Smoothie.jpg";

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState("Kopi");

  const menus = [
    // Kopi (6)
    { id: 1, img: img1, title: "Espresso", price: 20000, category: "Kopi" },
    { id: 2, img: img2, title: "Cappuccino", price: 25000, category: "Kopi" },
    { id: 3, img: img3, title: "Latte", price: 27000, category: "Kopi" },
    { id: 4, img: img4, title: "Americano", price: 22000, category: "Kopi" },
    { id: 5, img: img5, title: "Macchiato", price: 28000, category: "Kopi" },
    { id: 6, img: img6, title: "Doppio", price: 30000, category: "Kopi" },

    // Matcha (6)
    { id: 7, img: matcha1, title: "Matcha Latte", price: 25000, category: "Matcha" },
    { id: 8, img: matcha2, title: "Iced Matcha Latte", price: 26000, category: "Matcha" },
    { id: 9, img: matcha3, title: "Matcha Frappuccino", price: 30000, category: "Matcha" },
    { id: 10, img: matcha4, title: "Matcha Espresso Fusion", price: 32000, category: "Matcha" },
    { id: 11, img: matcha5, title: "Matcha Vanilla Latte", price: 28000, category: "Matcha" },
    { id: 12, img: matcha6, title: "Matcha Smoothie", price: 27000, category: "Matcha" },

    // Makanan (6)
    { id: 13, img: food1, title: "Croissant", price: 18000, category: "Makanan" },
    { id: 14, img: food2, title: "Sandwich", price: 25000, category: "Makanan" },
    { id: 15, img: food3, title: "Donat", price: 15000, category: "Makanan" },
    { id: 16, img: food4, title: "Muffin Coklat", price: 20000, category: "Makanan" },
    { id: 17, img: food5, title: "Roti Bakar", price: 12000, category: "Makanan" },
    { id: 18, img: food6, title: "Kue Keju", price: 28000, category: "Makanan" },
  ];

  // Cuma ada 3 kategori
  const categories = ["Kopi", "Matcha", "Makanan"];

  const filteredMenus = menus.filter(
    (item) => item.category === selectedCategory
  );

  return (
    <section
      id="menu"
      className="min-h-screen flex flex-col justify-center lg:px-32 px-5 bg-backgroundColor"
    >
      <h1 className="font-semibold text-center text-4xl mt-24 mb-8">
        Menu Kami
      </h1>

      {/* Pilihan kategori */}
      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full shadow-md transition ${
              selectedCategory === cat
                ? "bg-brightColor text-white scale-105"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Daftar menu */}
      <div className="flex flex-wrap pb-8 gap-8 justify-center">
        {filteredMenus.map((item) => (
          <MenuCard
            key={item.id}
            id={item.id}
            img={item.img}
            title={item.title}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
};

export default Menu;
