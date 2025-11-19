// src/components/Cart.jsx
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, totalPrice, increaseQty, decreaseQty } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);
  const [buyer, setBuyer] = useState({ nama: "", hp: "", alamat: "", tipe: "Dine-in" });
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckedOut(true);
  };

  return (
    <section
      id="cart"
      className="min-h-screen flex flex-col items-center justify-center bg-white px-5 lg:px-32"
    >
      <h1 className="text-4xl font-semibold text-center mt-24 mb-8">Keranjang</h1>

      {cart.length === 0 && !checkedOut ? (
        <p className="text-lg">Keranjang kosong</p>
      ) : (
        <div className="w-full max-w-2xl space-y-4">
          {!checkedOut && (
            <>
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row justify-between items-center bg-gray-100 p-4 rounded-xl shadow-sm"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-gray-600">
                      Rp {item.price.toLocaleString()} x {item.quantity}
                    </p>
                    <p className="text-sm font-medium text-gray-800">
                      Subtotal: Rp {(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 my-2 md:my-0">
                    <button
                      onClick={() => decreaseQty(item.title)}
                      className="px-3 py-1 bg-gray-300 rounded-lg hover:bg-gray-400"
                    >
                      ➖
                    </button>
                    <span className="font-medium">{item.quantity}</span>
                    <button
                      onClick={() => increaseQty(item.title)}
                      className="px-3 py-1 bg-gray-300 rounded-lg hover:bg-gray-400"
                    >
                      ➕
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.title)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    Hapus
                  </button>
                </div>
              ))}

              <div className="flex justify-between font-bold text-lg border-t pt-3 mt-3">
                <span>Total:</span>
                <span>Rp {totalPrice.toLocaleString()}</span>
              </div>

              {/* Form Pembeli */}
              <div className="bg-gray-50 p-4 rounded-lg shadow-md space-y-3">
                <h2 className="text-xl font-semibold">Informasi Pembeli</h2>
                <input
                  type="text"
                  placeholder="Nama Pembeli"
                  value={buyer.nama}
                  onChange={(e) => setBuyer({ ...buyer, nama: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Nomor HP (opsional)"
                  value={buyer.hp}
                  onChange={(e) => setBuyer({ ...buyer, hp: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Alamat"
                  value={buyer.alamat}
                  onChange={(e) => setBuyer({ ...buyer, alamat: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <select
                  value={buyer.tipe}
                  onChange={(e) => setBuyer({ ...buyer, tipe: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                >
                  <option value="Dine-in">Makan di Tempat</option>
                  <option value="Takeaway">Bawa Pulang</option>
                </select>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-brightColor text-white py-2 rounded-lg mt-4 hover:bg-opacity-80"
              >
                Checkout
              </button>
            </>
          )}

          {/* Ringkasan setelah Checkout */}
          {checkedOut && (
            <div className="bg-white border rounded-xl shadow-md p-4 mt-6 text-center">
              <h2 className="text-2xl font-bold mb-3">Ringkasan Pesanan</h2>

              <div className="mb-4 text-left">
                <p><strong>Nama:</strong> {buyer.nama || "Tidak diisi"}</p>
                {buyer.hp && <p><strong>No. HP:</strong> {buyer.hp}</p>}
                {buyer.alamat && <p><strong>Alamat:</strong> {buyer.alamat}</p>}
                <p><strong>Tipe Pesanan:</strong> {buyer.tipe}</p>
              </div>

              <ul className="space-y-2 text-left">
                {cart.map((item, index) => (
                  <li key={index} className="flex justify-between">
                    <span>
                      {item.title} x {item.quantity}
                    </span>
                    <span>
                      Rp {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-between font-bold text-lg border-t pt-3 mt-3">
                <span>Total:</span>
                <span>Rp {totalPrice.toLocaleString()}</span>
              </div>

              <p className="text-sm text-gray-600 mt-2 mb-4">
                Terima kasih, pesanan Anda sedang diproses ☕
              </p>

              <button
                onClick={() => navigate("/menu")}
                className="bg-brightColor text-white px-6 py-2 rounded-lg hover:bg-opacity-80"
              >
                Kembali ke Menu
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Cart;
