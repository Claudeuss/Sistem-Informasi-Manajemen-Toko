import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatusBadge from "../components/StatusBadge";
import { ASSETS, lowStockItems, recentActivities } from "../data/mockData";

export default function Dashboard() {
  return (
    <div className="flex bg-gradient-to-r from-[#f6faff] to-[#f6faff] min-h-screen w-full text-[#171c20]">
      {/* 1. Sidebar yang bisa dipakai di halaman lain juga */}
      <Sidebar activePage="Dashboard" />

      <main className="flex-1 flex flex-col ml-[260px]">
        {/* 2. Header yang bisa dipakai di halaman lain */}
        <Header />

        {/* Dynamic Content untuk Dashboard */}
        <div className="flex flex-col gap-6 p-6">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-[#171c20]">
                Selamat datang, Owner
              </h2>
              <div className="flex items-center gap-2 text-base text-[#3e4850]">
                <span>Selasa, 21 Juli 2026</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#bec8d2]" />
                <span>Shift Pagi</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 border border-[#bec8d2] rounded-lg px-4 py-2.5 text-xs font-semibold">
                <img
                  alt=""
                  className="w-[9px] h-[9px]"
                  src={ASSETS.imgDownload}
                />
                Export Report
              </button>
              <button className="flex items-center gap-2 bg-[#006591] text-white rounded-lg px-4 py-2.5 text-xs font-semibold">
                <img
                  alt=""
                  className="w-[9px] h-[9px]"
                  src={ASSETS.imgRefresh}
                />
                Refresh Data
              </button>
            </div>
          </div>

          {/* Grid Ringkasan (Cards) */}
          <div className="grid grid-cols-3 gap-6 w-full">
            <div className="relative bg-white border border-[#bec8d2] rounded-lg shadow-sm px-6 pt-6 pb-9 overflow-hidden">
              <img
                alt=""
                className="absolute right-0 top-0 w-[87px] h-[72px]"
                src={ASSETS.imgCardBg1}
              />
              <p className="text-xs font-semibold uppercase tracking-wide text-[#3e4850]">
                Penjualan Hari Ini
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-2xl font-bold tracking-tight">
                  Rp 12.450.000
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-[#006591]">
                  <img
                    alt=""
                    className="w-[11.6px] h-[7px]"
                    src={ASSETS.imgTrendUp}
                  />
                  +12%
                </span>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#bec8d2]">
                <span className="text-xs text-[#3e4850]">
                  Target: Rp 15.000.000
                </span>
                <div className="w-24 h-1.5 rounded-full bg-[#dee3e9] overflow-hidden">
                  <div
                    className="h-full bg-[#006591]"
                    style={{ width: "83%" }}
                  />
                </div>
              </div>
            </div>

            <div className="relative bg-white border border-[#bec8d2] rounded-lg shadow-sm px-6 pt-6 pb-9 overflow-hidden">
              <img
                alt=""
                className="absolute right-0 top-0 w-[77px] h-[82px]"
                src={ASSETS.imgCardBg2}
              />
              <p className="text-xs font-semibold uppercase tracking-wide text-[#3e4850]">
                Jumlah Transaksi
              </p>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-2xl font-bold tracking-tight">142</span>
                <span className="text-xs text-[#505f76]">Pesanan</span>
              </div>
              <div className="mt-4 pt-4 border-t border-[#bec8d2] text-xs text-[#3e4850]">
                Rata-rata:{" "}
                <span className="font-bold text-[#171c20]">Rp 87.676</span> /
                transaksi
              </div>
            </div>

            <div className="relative bg-[#ffdad6]/30 border border-[#ba1a1a]/20 rounded-lg shadow-sm p-6 overflow-hidden">
              <img
                alt=""
                className="absolute right-0 top-0 w-[87px] h-[79.5px]"
                src={ASSETS.imgCardBg3}
              />
              <p className="text-xs font-bold uppercase tracking-wide text-[#ba1a1a]">
                Stok Menipis
              </p>
              <div className="flex items-baseline gap-2 mt-2 text-[#ba1a1a]">
                <span className="text-4xl font-bold tracking-tight">8</span>
                <span className="text-xs">Produk butuh restock</span>
              </div>
              <div className="mt-4 pt-4 border-t border-[#ba1a1a]/10 text-xs text-[#ba1a1a]/80">
                Memerlukan perhatian segera
              </div>
            </div>
          </div>

          {/* Tabel / Widget Row */}
          <div className="grid grid-cols-2 gap-6 w-full items-stretch">
            {/* Widget Stok */}
            <div className="bg-white border border-[#bec8d2] rounded-lg flex flex-col">
              <div className="flex items-center justify-between px-6 pt-6 pb-6 border-b border-[#bec8d2]">
                <div className="flex items-center gap-3">
                  <img alt="" className="w-9 h-9" src={ASSETS.imgWidgetIcon1} />
                  <h4 className="text-xl font-bold">Detail Stok Menipis</h4>
                </div>
                <a href="#" className="text-xs font-semibold text-[#006591]">
                  Lihat semua
                </a>
              </div>
              <div className="overflow-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#f0f4fa]">
                    <tr>
                      <th className="px-6 py-3 text-xs font-semibold text-[#3e4850]">
                        Produk
                      </th>
                      <th className="px-6 py-3 text-xs font-semibold text-[#3e4850] text-center">
                        Stok
                      </th>
                      <th className="px-6 py-3 text-xs font-semibold text-[#3e4850] text-right">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStockItems.map((item, i) => (
                      <tr
                        key={item.sku}
                        className={i > 0 ? "border-t border-[#bec8d2]" : ""}
                      >
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold">{item.name}</p>
                          <p className="text-xs text-[#3e4850]">
                            {item.category} • SKU: {item.sku}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-center align-bottom whitespace-nowrap">
                          <span className="font-mono text-sm">
                            {item.stock}{" "}
                          </span>
                          <span className="text-xs text-[#3e4850]">
                            {item.unit}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <StatusBadge status={item.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Widget Aktivitas */}
            <div className="bg-white border border-[#bec8d2] rounded-lg flex flex-col">
              <div className="flex items-center justify-between px-6 pt-6 pb-6 border-b border-[#bec8d2]">
                <div className="flex items-center gap-3">
                  <img
                    alt=""
                    className="w-[34px] h-[34px]"
                    src={ASSETS.imgWidgetIcon2}
                  />
                  <h4 className="text-xl font-bold">Aktivitas Terbaru</h4>
                </div>
                <a href="#" className="text-xs font-semibold text-[#006591]">
                  Lihat semua
                </a>
              </div>
              <div className="flex flex-col gap-4 p-4 overflow-auto">
                {recentActivities.map((act, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-3 rounded-lg"
                  >
                    <div className="flex items-center justify-center rounded-xl shrink-0 w-12 h-12 bg-[#006591]/10">
                      <img
                        alt=""
                        className="w-5 h-5"
                        src={ASSETS.imgSaleIcon}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{act.title}</p>
                      <p className="text-xs text-[#3e4850] truncate">
                        {act.subtitle}
                      </p>
                    </div>
                    <div className="flex flex-col items-end shrink-0">
                      <span className="font-mono text-sm text-[#006591]">
                        {act.amount}
                      </span>
                      <span className="text-[10px] uppercase text-[#3e4850]">
                        {act.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
