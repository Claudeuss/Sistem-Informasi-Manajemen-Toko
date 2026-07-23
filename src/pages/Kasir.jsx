import React, { useState, useMemo } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import CartItem from "../components/CartItem";
import {
  KASIR_ASSETS,
  products,
  quickCashOptions,
  formatRupiah,
} from "../data/kasirData";

export default function Kasir() {
  const [cart, setCart] = useState([]);
  const [paidAmount, setPaidAmount] = useState("");

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i,
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const changeQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const removeItem = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);

  const subtotal = useMemo(
    () => cart.reduce((sum, i) => sum + i.price * i.qty, 0),
    [cart],
  );
  const total = subtotal;
  const paid = Number(paidAmount) || 0;
  const change = paid - total;

  const addQuickCash = (amount) => setPaidAmount(String(paid + amount));
  const setExactCash = () => setPaidAmount(String(total));

  return (
    <div className="flex bg-white min-h-screen w-full text-[#171c20]">
      {/* 1. Reuse Sidebar Global */}
      <Sidebar activePage="Kasir" />

      {/* Main Area */}
      <div className="flex flex-1 ml-[260px] h-screen">
        <div className="flex flex-1 flex-col bg-[#f6faff]">
          {/* 2. Reuse Header Global */}
          <Header />

          {/* Product Grid */}
          <div className="flex-1 overflow-auto p-6">
            <div className="grid grid-cols-4 gap-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Cart Sidebar */}
        <aside className="w-[420px] bg-white border-l border-[#bec8d2] flex flex-col h-screen shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1)]">
          <div className="flex items-center justify-between px-6 pt-6 pb-[25px] border-b border-[#bec8d2]">
            <div className="flex items-center gap-2">
              <img
                alt=""
                className="w-[22px] h-[19px]"
                src={KASIR_ASSETS.imgCartIcon}
              />
              <h2 className="text-xl font-bold">Keranjang</h2>
            </div>
            <button
              onClick={clearCart}
              className="flex items-center gap-1 p-2 rounded"
            >
              <img
                alt=""
                className="w-[16.7px]"
                src={KASIR_ASSETS.imgTrashIcon}
              />
              <span className="text-xs font-bold text-[#ba1a1a]">
                Kosongkan
              </span>
            </button>
          </div>

          <div className="flex-1 min-h-0 overflow-auto p-6 flex flex-col gap-4">
            {cart.length === 0 ? (
              <p className="text-sm text-[#3e4850] text-center pt-8">
                Keranjang masih kosong
              </p>
            ) : (
              cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onChangeQty={changeQty}
                  onRemove={removeItem}
                />
              ))
            )}
          </div>

          {/* Transaction Panel */}
          <div className="bg-[#eaeef4] border-t border-[#bec8d2] flex flex-col gap-4 px-6 pt-[25px] pb-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between">
                <span className="text-sm text-[#3e4850]">Subtotal</span>
                <span className="text-[13px] text-[#3e4850]">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              <div className="flex items-start justify-between">
                <span className="text-2xl font-bold tracking-tight">Total</span>
                <span className="text-[13px] tracking-tight">
                  {formatRupiah(total)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold text-[#3e4850]">
                Jumlah Bayar
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={paidAmount}
                  onChange={(e) => setPaidAmount(e.target.value)}
                  placeholder="0"
                  className="w-full bg-[#f6faff] border-2 border-[#bec8d2] rounded-lg pl-[50px] pr-[18px] py-3.5 text-xl outline-none"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base font-bold text-[#3e4850]">
                  Rp
                </span>
              </div>
              <div className="flex gap-2">
                {quickCashOptions.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => addQuickCash(amount)}
                    className="flex-1 bg-[#f6faff] border border-[#bec8d2] rounded px-2 py-2.5 text-xs font-bold text-center"
                  >
                    {amount.toLocaleString("id-ID")}
                  </button>
                ))}
                <button
                  onClick={setExactCash}
                  className="flex-1 bg-[#006591]/10 border border-[#006591]/20 rounded px-2 py-2.5 text-xs font-bold text-[#006591] text-center"
                >
                  Pas
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-[#006591]/10 border border-[#006591]/20 p-[17px]">
              <span className="text-xs font-bold uppercase tracking-wide text-[#006591]">
                Kembalian
              </span>
              <span className="text-xl font-bold text-[#006591]">
                {formatRupiah(Math.max(0, change))}
              </span>
            </div>

            <button
              disabled={cart.length === 0 || paid < total}
              className={`flex items-center justify-center gap-3 rounded-lg py-4 text-xl font-bold text-white shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1)] ${
                cart.length === 0 || paid < total
                  ? "bg-[#bec8d2] cursor-not-allowed"
                  : "bg-[#006591]"
              }`}
            >
              <img
                alt=""
                className="w-5 h-5"
                src={KASIR_ASSETS.imgConfirmIcon}
                style={{ filter: "invert(1)" }}
              />
              Konfirmasi Transaksi
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
