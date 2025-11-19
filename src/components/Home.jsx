// src/components/Home.jsx
import React from "react";
import heroImg from "../assets/img/home.png";
import { FaCoffee } from "react-icons/fa"; // icon cangkir kopi

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-yellow-50 to-yellow-100 px-5 lg:px-32"
    >
      {/* Teks */}
      <div className="flex-1 text-center md:text-left space-y-6">
        <h1 className="text-5xl font-bold">
          Selamat Datang di{" "}
          <span className="text-brightColor">Coffee Shop</span>{" "}
          <FaCoffee className="inline text-amber-500 ml-2" />
        </h1>
        <p className="text-lg max-w-xl">
          Mulai harimu dengan secangkir kopi hangat yang penuh rasa.  
          Kopi kami dibuat dari biji pilihan dengan aroma khas untuk meningkatkan mood dan produktivitasmu.
        </p>
        {/* Tulisan script menggantikan tombol */}
        <p className="mt-4 text-brightColor font-script text-3xl">
          Pesan Sekarang
        </p>
      </div>

      {/* Gambar */}
      <div className="flex-1 mt-10 md:mt-0 relative">
        <img
          src={heroImg}
          alt="Coffee Hero"
          className="rounded-2xl w-full object-cover"
        />
        {/* Icon cangkir kopi animasi */}
        <div className="absolute top-10 right-5 text-7xl animate-bounce opacity-5000">
          ☕
        </div>
      </div>
    </section>
  );
};

export default Home;
