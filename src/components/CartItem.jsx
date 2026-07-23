import React from "react";
import { KASIR_ASSETS, formatRupiah } from "../data/kasirData";

export default function CartItem({ item, onChangeQty, onRemove }) {
  return (
    <div className="flex items-center gap-4 w-full">
      <div className="flex-1 min-w-0">
        <p className="text-base font-bold text-[#171c20] leading-6">
          {item.name}
        </p>
        <p className="text-[13px] text-[#3e4850]">{formatRupiah(item.price)}</p>
      </div>
      <div className="flex items-center gap-1 rounded-xl bg-[#e4e8ee] p-1">
        <button
          onClick={() => onChangeQty(item.id, item.qty - 1)}
          className="flex items-center justify-center w-7 h-7 rounded-xl"
        >
          <img alt="Kurangi" className="w-2.5" src={KASIR_ASSETS.imgMinus} />
        </button>
        <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
        <button
          onClick={() => onChangeQty(item.id, item.qty + 1)}
          className="flex items-center justify-center w-7 h-7 rounded-xl"
        >
          <img alt="Tambah" className="w-2.5" src={KASIR_ASSETS.imgPlusSmall} />
        </button>
      </div>
      <div className="w-24 text-right">
        <p className="text-[13px] font-bold text-[#171c20]">
          {formatRupiah(item.price * item.qty)}
        </p>
      </div>
      <button onClick={() => onRemove(item.id)} className="p-1">
        <img alt="Hapus" className="w-3" src={KASIR_ASSETS.imgRemoveItem} />
      </button>
    </div>
  );
}
