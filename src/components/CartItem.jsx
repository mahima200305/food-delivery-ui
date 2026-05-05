import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatters";
import Button from "./Button";
import Card from "./Card";
import QuantitySelector from "./QuantitySelector";

export default function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeItem } = useCart();

  return (
    <Card className="p-4">
      <div className="flex gap-4">
        <img
          src={item.image}
          alt={item.name}
          className="h-24 w-24 rounded-3xl object-cover"
        />
        <div className="flex flex-1 flex-col justify-between gap-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                {item.restaurantName}
              </p>
              <h3 className="mt-1 text-base font-bold text-slate-900">{item.name}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {formatCurrency(item.price)} each
              </p>
            </div>
            <Button
              variant="outline"
              className="px-3 py-2 text-xs"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </Button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <QuantitySelector
              quantity={item.quantity}
              compact
              onIncrement={() => increaseQuantity(item.id)}
              onDecrement={() => decreaseQuantity(item.id)}
            />
            <p className="text-base font-bold text-slate-900">
              {formatCurrency(item.quantity * item.price)}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
