import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ASSETS, navItems } from "../data/mockData";

export default function Sidebar({ onOpenCashier, onLogout }) {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] bg-[#f6faff] border-r border-[#bec8d2] flex flex-col px-4 py-4 z-10">
      {/* Header */}
      <div className="pb-8 px-4">
        <h1 className="text-[#006591] text-xl font-bold leading-7">
          Toko Leha
        </h1>
        <p className="text-[#3e4850] text-xs">Admin Terminal</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-1 pt-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-[#d0e1fb] text-[#54647a] font-bold"
                  : "text-[#3e4850] hover:bg-[#eef3fb]"
              }`}
            >
              <img src={item.icon} alt={item.label} className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="pt-4 border-t border-[#bec8d2]">
        <button
          onClick={onOpenCashier}
          className="w-full mb-4 flex items-center justify-center gap-2 rounded-lg bg-[#006591] px-4 py-3 text-white text-sm font-bold shadow-lg shadow-[#006591]/20 hover:bg-[#00567a] transition"
        >
          <img
            src={ASSETS.imgOpenCashier}
            alt="Buka Kasir"
            className="w-5 h-5"
          />
          Buka Kasir
        </button>

        <Link
          to="/settings"
          className="flex items-center gap-3 px-4 py-3 text-sm text-[#3e4850] rounded-lg hover:bg-[#eef3fb] transition"
        >
          <img
            src={ASSETS.imgSettingsIcon}
            alt="Pengaturan"
            className="w-5 h-5"
          />
          Pengaturan
        </Link>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#ba1a1a] rounded-lg hover:bg-red-50 transition"
        >
          <img
            src={ASSETS.imgLogoutIcon}
            alt="Keluar"
            className="w-[18px] h-[18px]"
          />
          Keluar
        </button>
      </div>
    </aside>
  );
}
