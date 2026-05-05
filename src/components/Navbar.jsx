import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { HomeIcon, ShoppingBagIcon, SparklesIcon } from "./Icons";

function navClasses({ isActive }) {
  return [
    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition",
    isActive
      ? "bg-brand-50 text-brand-700"
      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
  ].join(" ");
}

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-zinc-50/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink
          to="/home"
          className="flex items-center gap-3 rounded-full border border-white/80 bg-white/90 px-4 py-2 shadow-soft transition hover:-translate-y-0.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-orange-400 text-white">
            <SparklesIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brand-500">Food Delivery</p>
            <p className="font-heading text-lg font-bold text-slate-900">Zest</p>
          </div>
        </NavLink>

        <nav className="flex items-center gap-2">
          <NavLink to="/home" className={navClasses}>
            <HomeIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Home</span>
          </NavLink>
          <NavLink to="/cart" className={navClasses}>
            <div className="relative">
              <ShoppingBagIcon className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">Cart</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
