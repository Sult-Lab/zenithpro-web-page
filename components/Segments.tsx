"use client";

import { motion } from "framer-motion";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const GROUPS = [
  {
    title: "Retail & shops",
    blurb: "Barcode scanning, variants, low-stock alerts and a printed receipt on every sale.",
    items: [
      "Supermarkets", "Provision stores", "Mini-marts", "Boutiques & fashion stores",
      "Shoe & bag stores", "Phone & accessories shops", "Electronics shops",
      "Computer & gadget stores", "Cosmetics & beauty stores", "Pharmacies & chemists",
      "Hardware & building materials", "Bookshops & stationery", "Auto parts & accessories",
      "Furniture & home stores", "Baby & kids stores", "Gift & party shops",
      "Sports & fitness stores", "Agro-input & farm supply shops",
    ],
  },
  {
    title: "Wholesale & distribution",
    blurb: "Bulk units like cartons and bags, customer balances, and debt tracking for buyers on account.",
    items: [
      "Wholesalers", "Distributors & dealers", "Warehouses & depots", "Bulk market traders",
      "Cash-and-carry stores", "Importers & traders", "Frozen food distributors",
      "Beverage & water distributors", "Building-material suppliers", "Stockists & super-dealers",
    ],
  },
  {
    title: "Food & beverage",
    blurb: "Sell by weight or volume, track ingredients, and turn recipes into finished stock.",
    items: [
      "Restaurants & canteens", "Fast-food outlets", "Bakeries & pastry shops",
      "Cafés & coffee shops", "Bars & lounges", "Catering & event food",
      "Foodstuff stores", "Grills, suya & BBQ spots", "Ice cream & smoothie bars",
      "Frozen foods & cold rooms",
    ],
  },
  {
    title: "Production & manufacturing",
    blurb: "Materials, recipes and production orders raw inputs go down, finished stock goes up.",
    items: [
      "Paint & chemical producers", "Soap & detergent makers", "Cosmetics & skincare brands",
      "Pure water & drinks producers", "Bread & snack factories", "Packaged-food makers",
      "Fashion & tailoring studios", "Furniture & woodwork", "Printing & branding presses",
      "Plastic & packaging makers", "Candle, perfume & fragrance makers",
      "Agro-processors (garri, flour, oil)", "Metal & fabrication workshops",
    ],
  },
  {
    title: "Agriculture & farming",
    blurb: "Track feed and materials in, finished output out, and sales to customers and markets.",
    items: [
      "Poultry farms", "Fish farms", "Livestock & piggery", "Egg & produce sellers",
      "Feed mills & feed stores", "Hatcheries", "Farm produce aggregators",
      "Agro-processing units",
    ],
  },
  {
    title: "Service businesses",
    blurb: "Sell services and products side by side, and keep every client's history and balance.",
    items: [
      "Laundry & dry cleaners", "Salons & barbershops", "Spas & massage studios",
      "Tailors & fashion designers", "Auto mechanics & workshops", "Car wash & detailing",
      "Phone & gadget repair", "Photo & video studios", "Cleaning companies",
      "Event rentals & decor", "Printing & photocopy centres", "Cyber cafés & business centres",
      "Gyms & fitness studios", "Tutorial & training centres",
    ],
  },
];

export default function Segments() {
  return (
    <section id="segments" className="container-px mx-auto max-w-7xl py-20 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--color-gold-dark)]">
          Who it&apos;s for
        </p>
        <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          If you sell it, make it, or serve people ZenithPro fits
        </h2>
        <p className="mt-4 text-[16px] leading-relaxed text-[var(--color-ink)]/65">
          From a single provision store to a multi-branch distributor, from a
          paint factory to a laundry here are the businesses already a
          natural fit.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: EASE_OUT }}
            className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-7"
          >
            <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
              {g.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-ink)]/60">
              {g.blurb}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-[var(--color-teal-deep)]/[0.07] px-3 py-1.5 text-[13px] text-[var(--color-ink)]/75"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <p className="mt-10 text-center text-[15px] text-[var(--color-ink)]/60">
        Don&apos;t see your business?{" "}
        <a
          href="#request-demo"
          className="font-medium text-[var(--color-teal-deep)] underline underline-offset-2"
        >
          Tell us what you do
        </a>{" "}
        and we&apos;ll show you how it fits.
      </p>
    </section>
  );
}
