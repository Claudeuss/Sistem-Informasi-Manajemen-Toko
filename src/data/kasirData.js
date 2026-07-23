export const KASIR_ASSETS = {
  imgSearchIcon:
    "https://www.figma.com/api/mcp/asset/872fa802-28b9-4518-813e-d1d60241bf27",
  imgBell:
    "https://www.figma.com/api/mcp/asset/8948f9af-d30b-4596-b3c4-8db150305cee",
  imgMsg:
    "https://www.figma.com/api/mcp/asset/94977b04-64bf-495c-89ce-453161092d61",
  imgPlus:
    "https://www.figma.com/api/mcp/asset/bde00a1f-37fd-4470-a52b-0fad83836aab",
  imgCartIcon:
    "https://www.figma.com/api/mcp/asset/e022b44c-182e-4652-a9cd-dac4b09043af",
  imgTrashIcon:
    "https://www.figma.com/api/mcp/asset/41446ac7-ea0a-48b5-9d94-7dc6016d6242",
  imgMinus:
    "https://www.figma.com/api/mcp/asset/9d095d07-a651-4c00-b0c0-42746a9466e1",
  imgPlusSmall:
    "https://www.figma.com/api/mcp/asset/3f75a773-d2be-40c0-98d1-a52f20c217b3",
  imgRemoveItem:
    "https://www.figma.com/api/mcp/asset/e9b6cd93-3562-4d98-aa55-8a2bb5d821e1",
  imgConfirmIcon:
    "https://www.figma.com/api/mcp/asset/a945ba67-bb4e-4347-be7c-c69cd4cf0d42",
};

export const products = [
  {
    id: "p1",
    category: "KOPI",
    name: "Kopi Arabika Leha 250g",
    price: 45000,
    stock: 24,
    unit: "pcs",
  },
  {
    id: "p2",
    category: "TUMBLER",
    name: "Tumbler Leha 500ml",
    price: 120000,
    stock: 0,
    unit: "pcs",
  },
  {
    id: "p3",
    category: "CAMILAN",
    name: "Granola Bar Berry 50g",
    price: 12500,
    stock: 156,
    unit: "pcs",
  },
  {
    id: "p4",
    category: "DAPUR",
    name: "Set Teko Keramik",
    price: 285000,
    stock: 8,
    unit: "pcs",
  },
];

export const quickCashOptions = [20000, 50000, 100000];

export function formatRupiah(value) {
  return "Rp " + Math.max(0, Math.round(value)).toLocaleString("id-ID");
}
