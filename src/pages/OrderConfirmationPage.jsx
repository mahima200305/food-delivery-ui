import { Link, useLocation } from "react-router-dom";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import OrderSummaryCard from "../components/OrderSummaryCard";
import PageHeader from "../components/PageHeader";
import { CheckCircleIcon, MapPinIcon, ShoppingBagIcon } from "../components/Icons";
import { useCart } from "../context/CartContext";

export default function OrderConfirmationPage() {
  const location = useLocation();
  const { lastOrder } = useCart();
  const order = location.state?.order || lastOrder;

  if (!order) {
    return (
      <EmptyState
        title="No recent order found"
        description="Place an order from checkout to see the confirmation details here."
        actionLabel="Start ordering"
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Order Confirmed"
        subtitle="Your food is in motion and the summary is ready below."
        backTo="/home"
        backLabel="Back home"
      />

      <section className="card-surface overflow-hidden p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full bg-emerald-50 px-4 py-2 text-emerald-700">
              <CheckCircleIcon className="h-5 w-5" />
              Order placed successfully
            </div>
            <h2 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Thanks for ordering with Zest.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              We have received your order and the kitchen has already started preparing
              it. Expect a courier update shortly.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Order ID
                </p>
                <p className="mt-2 text-lg font-bold text-slate-900">{order.id}</p>
                <p className="mt-1 text-sm text-slate-500">{order.createdAt}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Payment
                </p>
                <p className="mt-2 text-lg font-bold text-slate-900">{order.paymentMethod}</p>
                <p className="mt-1 text-sm text-slate-500">Paid on confirmation</p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-3xl bg-brand-50 p-4">
              <div className="rounded-2xl bg-white p-3 text-brand-600 shadow-sm">
                <MapPinIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Delivery address</p>
                <p className="mt-1 text-sm text-slate-500">{order.address}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] bg-gradient-to-br from-brand-500 to-orange-400 p-6 text-white shadow-lift">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/15 p-3">
                <ShoppingBagIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-white/70">Status</p>
                <p className="text-xl font-bold">Preparing your order</p>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                <span className="text-sm text-white/80">Kitchen started</span>
                <span className="font-semibold">Now</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                <span className="text-sm text-white/80">Courier assignment</span>
                <span className="font-semibold">2-4 min</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                <span className="text-sm text-white/80">Estimated arrival</span>
                <span className="font-semibold">25-30 min</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <OrderSummaryCard
          items={order.items}
          subtotal={order.subtotal}
          deliveryFee={order.deliveryFee}
          taxes={order.taxes}
          total={order.total}
          title="Order summary"
        />
        <div className="card-surface flex flex-col justify-between p-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
              Next Steps
            </p>
            <h3 className="mt-2 text-2xl font-bold text-slate-900">Keep the momentum going</h3>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Head back to the home page to discover more restaurants or repeat the same
              favorites with just a few taps.
            </p>
          </div>
          <Button as={Link} to="/home" className="mt-6">
            Order More Food
          </Button>
        </div>
      </div>
    </div>
  );
}
