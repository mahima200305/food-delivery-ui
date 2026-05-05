import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import MenuCategoryTabs from "../components/MenuCategoryTabs";
import MenuItem from "../components/MenuItem";
import PageHeader from "../components/PageHeader";
import { ClockIcon, MapPinIcon, ShoppingBagIcon, StarIcon } from "../components/Icons";
import { useCart } from "../context/CartContext";
import { getRestaurantById } from "../data/restaurants";
import { formatCurrency } from "../utils/formatters";

export default function RestaurantDetailsPage() {
  const { restaurantId } = useParams();
  const restaurant = getRestaurantById(restaurantId);
  const { cartCount, total } = useCart();
  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    if (restaurant) {
      setActiveCategory(restaurant.menuCategories[0]?.id || "");
    }
  }, [restaurant]);

  const activeItems = useMemo(() => {
    return restaurant?.menuCategories.find((category) => category.id === activeCategory)?.items || [];
  }, [activeCategory, restaurant]);

  if (!restaurant) {
    return (
      <EmptyState
        title="Restaurant not found"
        description="The restaurant you are looking for is not available in this demo."
        actionLabel="Back to Home"
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={restaurant.name}
        subtitle="Restaurant details, menu categories, and quick cart updates."
        backTo="/home"
        backLabel="Back to discovery"
      />

      <section className="overflow-hidden rounded-[32px] bg-white shadow-soft">
        <div className="relative h-64 sm:h-80">
          <img
            src={restaurant.bannerImage}
            alt={restaurant.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
            <div className="max-w-3xl">
              <div className="mb-4 flex flex-wrap gap-2">
                {restaurant.categories.map((category) => (
                  <span
                    key={category}
                    className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur"
                  >
                    {category}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl font-extrabold sm:text-4xl">{restaurant.name}</h1>
              <p className="mt-2 text-white/75">{restaurant.cuisine}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/85">
                <div className="inline-flex items-center gap-2">
                  <StarIcon className="h-4 w-4 text-yellow-300" />
                  {restaurant.rating} rating
                </div>
                <div className="inline-flex items-center gap-2">
                  <ClockIcon className="h-4 w-4 text-orange-300" />
                  {restaurant.deliveryTime}
                </div>
                <div className="inline-flex items-center gap-2">
                  <MapPinIcon className="h-4 w-4 text-orange-300" />
                  {restaurant.location}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
              Menu
            </p>
            <h2 className="text-2xl font-bold text-slate-900">Pick your favorites</h2>
          </div>
          <div className="hidden rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-500 shadow-soft sm:inline-flex">
            Delivery fee {formatCurrency(restaurant.deliveryFee)}
          </div>
        </div>

        <MenuCategoryTabs
          categories={restaurant.menuCategories}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />

        <div className="space-y-4">
          {activeItems.map((item) => (
            <MenuItem key={item.id} item={item} restaurant={restaurant} />
          ))}
        </div>
      </section>

      {cartCount > 0 && (
        <div className="sticky bottom-4 z-20">
          <div className="card-surface flex items-center justify-between gap-4 border border-brand-100 px-4 py-4 shadow-lift">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-brand-50 p-3 text-brand-600">
                <ShoppingBagIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{cartCount} items in cart</p>
                <p className="text-sm text-slate-500">{formatCurrency(total)} total so far</p>
              </div>
            </div>
            <Button as={Link} to="/cart">
              View Cart
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
