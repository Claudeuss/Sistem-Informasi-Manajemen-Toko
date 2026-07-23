import React from "react";
import { ASSETS } from "../data/mockData";

export default function Header() {
  return (
    <header className="flex items-center justify-between h-16 px-6 bg-[#f6faff] border-b border-[#bec8d2]">
      <div className="flex-1 max-w-[448px] relative">
        <input
          type="text"
          placeholder="Cari transaksi atau barang... (Ctrl + K)"
          className="w-full bg-[#f0f4fa] border border-[#bec8d2] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#6b7280] outline-none"
        />
        <img
          alt=""
          className="w-[18px] h-[18px] absolute left-3 top-1/2 -translate-y-1/2"
          src={ASSETS.imgIcon}
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <img
            alt="Pesan"
            className="w-4 h-5 cursor-pointer"
            src={ASSETS.imgMsg}
          />
          <img
            alt="Notifikasi"
            className="w-5 h-5 cursor-pointer"
            src={ASSETS.imgBell}
          />
          <img
            alt="Pengaturan"
            className="w-[18px] h-5 cursor-pointer"
            src={ASSETS.imgSettings}
          />
        </div>
        <div className="flex items-center gap-3 pl-6 border-l border-[#bec8d2]">
          <div className="text-right">
            <p className="text-sm font-bold text-[#171c20] leading-tight">
              Leha Store Owner
            </p>
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#3e4850]">
              Admin
            </p>
          </div>
          <img
            alt="Avatar"
            className="w-10 h-10 rounded-xl border-2 border-[#89ceff] object-cover"
            src={ASSETS.imgAvatar}
          />
        </div>
      </div>
    </header>
  );
}
