import { Link } from "react-router-dom";
import Card from "./Card";
import { ClockIcon, MapPinIcon, StarIcon } from "./Icons";

export default function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="block">
      <Card hover className="overflow-hidden">
        <div className="relative h-52 overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/65 to-transparent px-5 py-4 text-white">
            <div className="mb-2 flex items-center justify-between gap-3">
              <h3 className="text-xl font-bold">{restaurant.name}</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">
                <StarIcon className="h-4 w-4 text-yellow-300" />
                {restaurant.rating}
              </span>
            </div>
            <p className="text-sm text-white/80">{restaurant.cuisine}</p>
          </div>
        </div>

        <div className="space-y-4 p-5">
          <div className="flex flex-wrap gap-2">
            {restaurant.categories.map((category) => (
              <span
                key={category}
                className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700"
              >
                {category}
              </span>
            ))}
          </div>

          <div className="grid gap-3 text-sm text-slate-500 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <ClockIcon className="h-4 w-4 text-brand-500" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-brand-500" />
              <span>{restaurant.location}</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
