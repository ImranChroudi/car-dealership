"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { vehicles, brands, priceBands } from "@/data/vehicles";
import { VehicleCard } from "@/components/vehicle-card";
import { PageHero } from "@/components/page-hero";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CompareBar } from "@/components/compare-bar";
import { CompareProvider } from "@/lib/compare";

type Filters = {
  brand: string;
  category: string;
  fuel: string;
  price: string;
  sort: string;
  query: string;
};

const CATEGORIES = ["All", "Supercar", "Hypercar", "Grand Tourer", "SUV", "Electric"];
const FUELS = ["All", "Petrol", "Hybrid", "Electric"];

function InventoryContent() {
  const [filters, setFilters] = useState<Filters>({
    brand: "All",
    category: "All",
    fuel: "All",
    price: "All",
    sort: "newest",
    query: "",
  });
  const [mobileFilters, setMobileFilters] = useState(false);

  const results = useMemo(() => {
    let list = [...vehicles];
    if (filters.brand !== "All") list = list.filter((v) => v.brand === filters.brand);
    if (filters.category !== "All") list = list.filter((v) => v.category === filters.category);
    if (filters.fuel !== "All") list = list.filter((v) => v.fuel === filters.fuel);
    if (filters.price !== "All") {
      const band = priceBands.find((b) => b.id === filters.price);
      if (band) list = list.filter((v) => v.price >= band.min && v.price < band.max);
    }
    if (filters.query) {
      const q = filters.query.toLowerCase();
      list = list.filter(
        (v) =>
          `${v.brand} ${v.name} ${v.engine} ${v.category}`
            .toLowerCase()
            .includes(q)
      );
    }
    switch (filters.sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "hp":
        list.sort((a, b) => b.horsepower - a.horsepower);
        break;
      case "newest":
        list.sort((a, b) => b.year - a.year);
        break;
      default:
        break;
    }
    return list;
  }, [filters]);

  const set = (key: keyof Filters, value: string) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const activeCount = Object.values(filters).filter(
    (v) => v !== "All" && v !== "newest" && v !== ""
  ).length;

  const FilterFields = (
    <>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" aria-hidden />
        <label htmlFor="inventory-search" className="sr-only">Search vehicles</label>
        <input
          id="inventory-search"
          value={filters.query}
          onChange={(e) => set("query", e.target.value)}
          placeholder="Search model, engine, brand…"
          className="h-12 w-full border border-white/15 bg-white/[0.04] pl-11 pr-4 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none"
        />
      </div>
      <Select
        aria-label="Filter by brand"
        value={filters.brand}
        onChange={(e) => set("brand", e.target.value)}
      >
        <option value="All">All Brands</option>
        {brands.map((b) => (
          <option key={b} value={b}>
            {b}
          </option>
        ))}
      </Select>
      <Select
        aria-label="Filter by category"
        value={filters.category}
        onChange={(e) => set("category", e.target.value)}
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c === "All" ? "All Categories" : c}
          </option>
        ))}
      </Select>
      <Select
        aria-label="Filter by fuel type"
        value={filters.fuel}
        onChange={(e) => set("fuel", e.target.value)}
      >
        {FUELS.map((f) => (
          <option key={f} value={f}>
            {f === "All" ? "All Fuel Types" : f}
          </option>
        ))}
      </Select>
      <Select
        aria-label="Filter by price"
        value={filters.price}
        onChange={(e) => set("price", e.target.value)}
      >
        <option value="All">Any Price</option>
        {priceBands.map((b) => (
          <option key={b.id} value={b.id}>
            {b.label}
          </option>
        ))}
      </Select>
      <Select
        aria-label="Sort results"
        value={filters.sort}
        onChange={(e) => set("sort", e.target.value)}
      >
        <option value="newest">Newest First</option>
        <option value="price-asc">Price: Low → High</option>
        <option value="price-desc">Price: High → Low</option>
        <option value="hp">Horsepower</option>
      </Select>
    </>
  );

  return (
    <>
      <PageHero
        eyebrow="The Atelier"
        title="Inventory"
        description="Every vehicle is certified, inspected across 212 points, and prepared to the AURUM standard before it joins the collection."
        image="/images/showroom/showroom-main.jpg"
        crumb="Inventory"
      />

      <section className="relative pb-28 pt-12">
        <div className="container-lux">
          <div className="mb-10 flex items-center justify-between">
            <p className="text-sm text-white/50">
              <strong className="font-heading text-lg text-white">{results.length}</strong>{" "}
              vehicles in the collection
            </p>
            <div className="hidden items-center gap-4 lg:flex">{FilterFields}</div>
            <div className="flex items-center gap-3 lg:hidden">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setMobileFilters((v) => !v)}
                aria-expanded={mobileFilters}
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden />
                Filters {activeCount > 0 && `(${activeCount})`}
              </Button>
              {(activeCount > 0 || filters.query) && (
                <button
                  onClick={() =>
                    setFilters({ brand: "All", category: "All", fuel: "All", price: "All", sort: "newest", query: "" })
                  }
                  className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-white/50 hover:text-gold"
                >
                  <X className="h-3.5 w-3.5" aria-hidden /> Clear
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {mobileFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mb-8 grid gap-3 overflow-hidden lg:hidden"
              >
                {FilterFields}
              </motion.div>
            )}
          </AnimatePresence>

          {results.length === 0 ? (
            <div className="border border-dashed border-white/15 py-24 text-center">
              <p className="font-display text-5xl text-white/25">Nothing Found</p>
              <p className="mt-3 text-sm text-white/45">
                Adjust your filters, or ask our concierge to source the vehicle you have in mind.
              </p>
              <Button variant="outline" className="mt-8" onClick={() => setFilters({ brand: "All", category: "All", fuel: "All", price: "All", sort: "newest", query: "" })}>
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((v, i) => (
                <VehicleCard key={v.slug} vehicle={v} index={i} compact />
              ))}
            </div>
          )}
        </div>
      </section>

      <CompareBar />
    </>
  );
}

export default function InventoryPage() {
  return (
    <CompareProvider>
      <InventoryContent />
    </CompareProvider>
  );
}
