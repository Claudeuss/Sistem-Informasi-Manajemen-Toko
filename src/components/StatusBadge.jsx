import React from "react";

export default function StatusBadge({ status }) {
  const styles = {
    KRITIS: "bg-[#ffdad6] text-[#93000a]",
    RENDAH: "bg-[#ffdcbd] text-[#693c00]",
  };

  return (
    <span
      className={`px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase ${styles[status] || "bg-gray-200 text-gray-800"}`}
    >
      {status}
    </span>
  );
}
