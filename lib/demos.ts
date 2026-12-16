// Demo videos shown in the hero and on /demo.
// Drop your recordings into /public/videos using these file names
// (mp4, H.264, ideally under ~15 MB each). Until a file exists, the
// player shows a "coming soon" card for that tab instead of a broken video.
// Optional: add /public/videos/<id>.jpg and set `poster` for a thumbnail.

export type Demo = {
  id: string;
  label: string; // short tab name
  title: string;
  desc: string;
  src: string;
  poster?: string;
};

export const DEMOS: Demo[] = [
  {
    id: "checkout",
    label: "Checkout",
    title: "Sales & checkout",
    desc: "Ring up a sale with cash, card, transfer, split or debt in under a minute.",
    src: "/videos/checkout.mp4",
  },
  {
    id: "receipts",
    label: "Receipt printing",
    title: "Receipt printing",
    desc: "A sale completes and the receipt prints straight from the terminal.",
    src: "/videos/receipts.mp4",
  },
  {
    id: "barcode",
    label: "Barcode scanning",
    title: "Barcode scanning",
    desc: "Scan a product at checkout and watch it land in the cart — no typing.",
    src: "/videos/barcode.mp4",
  },
  {
    id: "inventory",
    label: "Inventory",
    title: "Inventory & stock",
    desc: "Live stock levels, variants and low-stock alerts across every branch.",
    src: "/videos/inventory.mp4",
  },
  {
    id: "production",
    label: "Production",
    title: "Materials, recipes & production",
    desc: "Turn raw materials into finished stock with a recipe and a production order.",
    src: "/videos/production.mp4",
  },
  {
    id: "offline",
    label: "Works offline",
    title: "Working without network",
    desc: "Keep selling when the network drops — records sync when it returns.",
    src: "/videos/offline.mp4",
  },
];
