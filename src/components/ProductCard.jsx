import React from "react";
import { KASIR_ASSETS, formatRupiah } from "../data/kasirData";

export default function ProductCard({ product, onAdd }) {
  const outOfStock = product.stock === 0;

  return (
    <div
      className={`flex flex-col gap-3 rounded-lg border border-[#bec8d2] bg-[#f6faff] p-[17px] relative ${
        outOfStock ? "opacity-50" : ""
      }`}
    >
      <div className="relative w-full h-[92px] rounded bg-[#e4e8ee] overflow-hidden flex items-center justify-center">
        {outOfStock && (
          <div className="absolute inset-0 bg-[#171c20]/40 flex items-center justify-center">
            <span className="bg-[#f6faff] rounded-xl px-3 py-1 text-xs font-bold text-[#171c20]">
              Habis
            </span>
          </div>
        )}
      </div>
      <div className="w-full">
        <p className="text-[12px] font-bold uppercase tracking-wide text-[#006591]">
          {product.category}
        </p>
        <p className="text-base text-[#171c20]">{product.name}</p>
        <div className="flex items-end justify-between pt-2">
          <div>
            <p className="text-[13px] font-bold text-[#171c20]">
              {formatRupiah(product.price)}
            </p>
            <p
              className={`text-xs ${outOfStock ? "text-[#ba1a1a]" : "text-[#3e4850]"}`}
            >
              Stok: {product.stock} {product.unit}
            </p>
          </div>
          <button
            disabled={outOfStock}
            onClick={() => onAdd(product)}
            className={`flex h-8 w-8 items-center justify-center rounded-xl ${
              outOfStock ? "bg-[#bec8d2] cursor-not-allowed" : "bg-[#006591]"
            }`}
          >
            <img
              alt="Tambah"
              className="w-3.5 h-3.5"
              src={KASIR_ASSETS.imgPlusSmall}
              style={{ filter: "invert(1)" }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
