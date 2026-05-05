import { formatCurrency } from "../utils/formatters";
import Card from "./Card";

export default function OrderSummaryCard({
  items,
  subtotal,
  deliveryFee,
  taxes,
  total,
  title = "Order Summary",
}) {
  return (
    <Card className="p-5">
      <div className="space-y-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
            Summary
          </p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">{title}</h2>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3 text-sm">
              <div>
                <p className="font-medium text-slate-800">
                  {item.quantity} x {item.name}
                </p>
                <p className="text-slate-400">{item.restaurantName}</p>
              </div>
              <p className="font-semibold text-slate-800">
                {formatCurrency(item.quantity * item.price)}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-3 rounded-3xl bg-slate-50 p-4 text-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-slate-500">
            <span>Delivery</span>
            <span>{formatCurrency(deliveryFee)}</span>
          </div>
          <div className="flex items-center justify-between text-slate-500">
            <span>Taxes</span>
            <span>{formatCurrency(taxes)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
