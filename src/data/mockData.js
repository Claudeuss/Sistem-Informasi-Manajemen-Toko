export const ASSETS = {
  imgAvatar:
    "https://www.figma.com/api/mcp/asset/b2b67c04-0c00-4ee3-b1ae-1e59ec38f099",
  imgIcon:
    "https://www.figma.com/api/mcp/asset/89f6631d-c54e-480f-829c-6e3e10a6285b",
  imgBell:
    "https://www.figma.com/api/mcp/asset/4a4f8af0-395e-4391-96ac-d6389eee6c4c",
  imgMsg:
    "https://www.figma.com/api/mcp/asset/3dca3cf6-72f8-454f-92f8-ac2892c2175e",
  imgSettings:
    "https://www.figma.com/api/mcp/asset/07e60f40-133b-4430-a236-bc65a47ac68f",
  imgDownload:
    "https://www.figma.com/api/mcp/asset/b8f47e66-d932-4e52-877b-94a23d0d304c",
  imgRefresh:
    "https://www.figma.com/api/mcp/asset/b207b854-775f-4f15-a7b9-910804b9bd25",
  imgTrendUp:
    "https://www.figma.com/api/mcp/asset/50ccdaf4-225e-47fd-ae48-8b5b9720a673",
  imgCardBg1:
    "https://www.figma.com/api/mcp/asset/e386b8c2-7428-4c9b-9fdb-a86054e09f23",
  imgCardBg2:
    "https://www.figma.com/api/mcp/asset/0ce97a64-64e4-40a8-bbf8-ec21e6b54d68",
  imgCardBg3:
    "https://www.figma.com/api/mcp/asset/2d9b5b48-3d9f-48e2-9c90-de642d383c60",
  imgWidgetIcon1:
    "https://www.figma.com/api/mcp/asset/65afb2f7-0178-4a7a-924c-56528c2ddf2f",
  imgWidgetIcon2:
    "https://www.figma.com/api/mcp/asset/30f65f49-12d5-4742-b7b9-d4fc7c584bbe",
  imgSaleIcon:
    "https://www.figma.com/api/mcp/asset/b55f4792-7554-4707-8577-a98cd59d3236",
  imgReceiveIcon:
    "https://www.figma.com/api/mcp/asset/eaa314d6-577b-44ed-a890-913eed0c0b8d",
  imgReturnIcon:
    "https://www.figma.com/api/mcp/asset/283a5645-6e5a-4242-802d-c71861f0a6c0",
  imgCashierIcon:
    "https://www.figma.com/api/mcp/asset/45915348-ac7c-4751-baaf-6881a845bd35",
  imgNavDashboard:
    "https://www.figma.com/api/mcp/asset/a6cc1ed5-fb8d-4ab7-9d6c-08241f853b0f",
  imgNavCashier:
    "https://www.figma.com/api/mcp/asset/5d1696c1-74d4-41db-9c79-8c8341eb6267",
  imgNavProduct:
    "https://www.figma.com/api/mcp/asset/38a6fb68-1fc3-499b-83f6-700632647b24",
  imgNavStock:
    "https://www.figma.com/api/mcp/asset/fb92d784-644f-46fe-8882-57b225d4c858",
  imgNavSupplier:
    "https://www.figma.com/api/mcp/asset/fb22ea4e-06d7-49f8-8a65-ce6a175dea24",
  imgNavPurchase:
    "https://www.figma.com/api/mcp/asset/d6623af0-9d38-4144-a845-80ad744a88b4",
  imgNavReport:
    "https://www.figma.com/api/mcp/asset/c5b010b4-0dc6-47f3-ad77-d07fea3ca2ff",
  imgNavHistory:
    "https://www.figma.com/api/mcp/asset/eeca429f-d7cd-4b57-9d88-f82111774d3a",
  imgOpenCashier:
    "https://www.figma.com/api/mcp/asset/7c510e93-acfb-4a56-bf95-479568363e23",
  imgSettingsIcon:
    "https://www.figma.com/api/mcp/asset/6df682ce-8748-4b62-9cf2-5be37e7d7e75",
  imgLogoutIcon:
    "https://www.figma.com/api/mcp/asset/3179a272-b7f5-414e-9271-7fa4fe32091e",
};

export const lowStockItems = [
  {
    name: "Minyak Goreng 2L",
    category: "Sembako",
    sku: "MNK-23",
    stock: 3,
    unit: "Pcs",
    status: "KRITIS",
  },
  {
    name: "Beras Premium 5kg",
    category: "Sembako",
    sku: "BRS-01",
    stock: 5,
    unit: "Pack",
    status: "RENDAH",
  },
  {
    name: "Gula Pasir 1kg",
    category: "Sembako",
    sku: "GUL-44",
    stock: 2,
    unit: "Pcs",
    status: "KRITIS",
  },
  {
    name: "Susu Kaleng SKM",
    category: "Minuman",
    sku: "SSK-12",
    stock: 8,
    unit: "Kaleng",
    status: "RENDAH",
  },
  {
    name: "Sabun Mandi Cair 450ml",
    category: "Kesehatan",
    sku: "SBN-99",
    stock: 4,
    unit: "Botol",
    status: "KRITIS",
  },
];

export const recentActivities = [
  {
    title: "Penjualan POS #TRX-9482",
    subtitle: "Oleh Kasir: Anita • 10:45 WIB",
    amount: "Rp 345.000",
    tag: "SELESAI",
    type: "sale",
  },
  {
    title: "Penerimaan Barang",
    subtitle: "Supplier: PT Sumber Makmur • 09:30 WIB",
    amount: "48 Items",
    tag: "MASUK",
    type: "receive",
  },
  {
    title: "Penjualan POS #TRX-9481",
    subtitle: "Oleh Kasir: Anita • 09:15 WIB",
    amount: "Rp 120.500",
    tag: "SELESAI",
    type: "sale",
  },
  {
    title: "Retur Barang #RET-004",
    subtitle: "Alasan: Rusak Kemasan • 08:45 WIB",
    amount: "- Rp 45.000",
    tag: "REFUND",
    type: "return",
  },
  {
    title: "Penjualan POS #TRX-9480",
    subtitle: "Oleh Kasir: Anita • 08:30 WIB",
    amount: "Rp 1.250.000",
    tag: "SELESAI",
    type: "sale",
  },
];

export const navItems = [
  { label: "Dashboard", icon: ASSETS.imgNavDashboard, path: "/" },
  { label: "Kasir", icon: ASSETS.imgNavCashier, path: "/kasir" },
  { label: "Barang", icon: ASSETS.imgNavProduct, path: "/barang" },
  { label: "Stok", icon: ASSETS.imgNavStock, path: "/stok" },
  { label: "Supplier", icon: ASSETS.imgNavSupplier, path: "/supplier" },
  { label: "Pembelian", icon: ASSETS.imgNavPurchase, path: "/pembelian" },
  { label: "Laporan", icon: ASSETS.imgNavReport, path: "/laporan" },
  { label: "Riwayat", icon: ASSETS.imgNavHistory, path: "/riwayat" },
];
