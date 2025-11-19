// src/components/About.jsx
import React from "react";
import aboutImg from "../assets/img/about.jpg";
import { FaCoffee, FaLeaf, FaHeart, FaClock, FaUsers } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen py-16 px-5 lg:px-32 bg-gradient-to-b from-amber-50 to-white flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20"
    >
      {/* Gambar */}
      <div className="flex-1 flex justify-center relative">
        <img
          src={aboutImg}
          alt="Coffee Shop Interior"
          className="rounded-2xl w-full max-w-md object-cover shadow-2xl border-8 border-white"
        />
        <FaCoffee className="absolute -top-4 -left-4 text-5xl text-amber-600 animate-bounce" />
        <FaLeaf className="absolute -bottom-6 -right-6 text-4xl text-green-600 animate-pulse" />
      </div>

      {/* Teks & Konten */}
      <div className="flex-1 space-y-8 text-center md:text-left">
        <h2 className="text-5xl font-bold text-amber-800">Tentang Coffee Shop</h2>
        
        <p className="text-lg text-gray-700 leading-relaxed">
          Selamat datang di <span className="font-bold text-amber-700">Coffee Shop</span> — tempat di mana 
          aroma kopi terbaik bertemu dengan suasana hangat dan nyaman. 
          Didirikan pada tahun 2023, kami berkomitmen menghadirkan pengalaman ngopi yang tak terlupakan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
          <div className="text-center bg-white p-6 rounded-xl shadow-lg">
            <FaHeart className="text-4xl text-red-500 mx-auto mb-3" />
            <h4 className="font-semibold text-xl">Dibuat dengan Cinta</h4>
          </div>
          <div className="text-center bg-white p-6 rounded-xl shadow-lg">
            <FaClock className="text-4xl text-amber-600 mx-auto mb-3" />
            <h4 className="font-semibold text-xl">Biji Disangrai Fresh</h4>
          </div>
          <div className="text-center bg-white p-6 rounded-xl shadow-lg">
            <FaUsers className="text-4xl text-green-600 mx-auto mb-3" />
            <h4 className="font-semibold text-xl">Keluarga Kedua</h4>
          </div>
        </div>

        <p className="text-lg text-gray-700 leading-relaxed">
          Setiap cangkir kopi yang kami sajikan adalah hasil dari pemilihan biji kopi berkualitas tinggi, 
          proses sangrai yang tepat, dan tangan barista berpengalaman. 
          Kami bukan hanya menjual kopi — kami menjual <span className="font-bold text-amber-700">kebahagiaan dalam cangkir</span>.
        </p>

        <div className="bg-amber-100 p-6 rounded-xl border-l-4 border-amber-600">
          <p className="text-xl italic text-amber-900 font-medium">
            "Bukan sekadar kopi, tapi cerita di balik setiap tegukan."
          </p>
        </div>

        <button className="mt-8 bg-amber-700 hover:bg-amber-800 text-white font-bold py-4 px-8 rounded-full shadow-lg transition transform hover:scale-105">
          Kunjungi Kami Sekarang
        </button>
      </div>
    </section>
  );
};

export default About;