import React from "react";
import rev1 from "../assets/img/eunsoo.jpeg";
import rev2 from "../assets/img/asacakep.jpg";
import rev3 from "../assets/img/robin.webp";
import { FaStar } from "react-icons/fa";

const Reviews = () => {
  const reviews = [
    {
      name: "EunSoo",
      text: "Kopi di sini bener-bener mantap! Aromanya khas dan rasanya seimbang.",
      img: rev1,
      rating: 5,
    },
    {
      name: "Asa",
      text: "Tempat yang pas buat ngopi pagi, bikin hari lebih semangat!",
      img: rev2,
      rating: 4,
    },
    {
      name: "Nico Robin",
      text: "Harga terjangkau, kualitas rasa top. Bakal jadi langganan nih.",
      img: rev3,
      rating: 5,
    },
  ];

  return (
    <section
      id="reviews"
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-yellow-50 to-yellow-100 px-5 lg:px-32 relative"
    >
      {/* Background dekoratif */}
      <div className="absolute top-10 left-10 text-7xl text-amber-100 opacity-10 rotate-12 pointer-events-none">
        ☕
      </div>
      <div className="absolute bottom-10 right-10 text-7xl text-amber-100 opacity-10 -rotate-12 pointer-events-none">
        ☕
      </div>

      <h1 className="text-4xl font-semibold text-center mt-24 mb-12 relative z-10">
        Ulasan Pelanggan
      </h1>

      <div className="grid md:grid-cols-3 gap-8 relative z-10">
        {reviews.map((rev, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md rounded-2xl p-6 text-center flex flex-col items-center transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl animate-fadeIn"
            style={{ animationDelay: `${idx * 0.2}s` }}
          >
            <img
              src={rev.img}
              alt={rev.name}
              className="w-20 h-20 rounded-full object-cover mb-4"
            />
            <div className="flex justify-center mb-2">
              {[...Array(rev.rating)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 mx-0.5" />
              ))}
            </div>
            <p className="italic mb-4">"{rev.text}"</p>
            <h3 className="font-semibold text-brightColor">- {rev.name}</h3>
          </div>
        ))}
      </div>

      {/* Animasi fade-in */}
      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease forwards;
        }
      `}</style>
    </section>
  );
};

export default Reviews;
