import { useMemo, useState } from "react";
import CategoryChips from "../components/CategoryChips";
import RestaurantCard from "../components/RestaurantCard";
import SearchBar from "../components/SearchBar";
import { MapPinIcon, SparklesIcon } from "../components/Icons";
import { featuredCategories, restaurants } from "../data/restaurants";

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesCategory =
        activeCategory === "All" || restaurant.categories.includes(activeCategory);

      const matchesSearch =
        restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase()) ||
        restaurant.location.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <div className="space-y-6">
      <section className="card-surface overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-brand-700 p-6 text-white sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
              <MapPinIcon className="h-4 w-4 text-orange-300" />
              Delivering to HSR Layout, Bangalore
            </div>
            <h1 className="mt-5 max-w-xl text-3xl font-extrabold leading-tight sm:text-5xl">
              Fresh picks for every craving, delivered beautifully.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Browse minimal, high-rated menus, jump into restaurant details, and build
              your cart without losing momentum.
            </p>
          </div>

          <div className="grid gap-4 rounded-[32px] border border-white/10 bg-white/10 p-5 backdrop-blur">
            {[
              "Curated bestsellers with fast re-ordering",
              "Smart category filtering for Pizza, Biryani, Desserts",
              "Seamless cart, checkout, and confirmation flow",
            ].map((highlight) => (
              <div key={highlight} className="flex items-start gap-3">
                <div className="mt-1 rounded-full bg-white/15 p-2">
                  <SparklesIcon className="h-4 w-4 text-orange-300" />
                </div>
                <p className="text-sm text-white/80">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
              Explore
            </p>
            <h2 className="text-2xl font-bold text-slate-900">Trending categories</h2>
          </div>
        </div>

        <CategoryChips
          categories={["All", ...featuredCategories]}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-slate-500">
              {visibleRestaurants.length} restaurant
              {visibleRestaurants.length === 1 ? "" : "s"} available
            </p>
            <h2 className="text-2xl font-bold text-slate-900">Popular near you</h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>

        {visibleRestaurants.length === 0 && (
          <div className="card-surface p-8 text-center">
            <h3 className="text-xl font-bold text-slate-900">No matches found</h3>
            <p className="mt-3 text-sm text-slate-500">
              Try a different search or switch category chips to discover more options.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
