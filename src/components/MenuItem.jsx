import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatters";
import Button from "./Button";
import Card from "./Card";
import QuantitySelector from "./QuantitySelector";

export default function MenuItem({ item, restaurant }) {
  const { addItem, decreaseQuantity, getItemQuantity, increaseQuantity } = useCart();
  const quantity = getItemQuantity(item.id);

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-4 p-4 sm:flex-row">
        <img
          src={item.image}
          alt={item.name}
          className="h-36 w-full rounded-3xl object-cover sm:h-32 sm:w-32"
        />

        <div className="flex flex-1 flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="mb-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {item.isVeg ? "Veg" : "Non-veg"}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
              </div>
              <p className="text-base font-bold text-slate-900">{formatCurrency(item.price)}</p>
            </div>
            <p className="text-sm leading-6 text-slate-500">{item.description}</p>
          </div>

          <div className="flex items-center justify-end">
            {quantity > 0 ? (
              <QuantitySelector
                quantity={quantity}
                onIncrement={() => increaseQuantity(item.id)}
                onDecrement={() => decreaseQuantity(item.id)}
              />
            ) : (
              <Button onClick={() => addItem(item, restaurant)} className="min-w-28">
                Add
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
