import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import OrderSummaryCard from "../components/OrderSummaryCard";
import PageHeader from "../components/PageHeader";
import { CreditCardIcon, MapPinIcon } from "../components/Icons";
import { useCart } from "../context/CartContext";

const paymentMethods = [
  {
    id: "card",
    title: "Credit / Debit Card",
    description: "Fastest checkout with saved cards.",
  },
  {
    id: "upi",
    title: "UPI",
    description: "Pay instantly using your favorite UPI app.",
  },
  {
    id: "cod",
    title: "Cash on Delivery",
    description: "Pay when your order reaches you.",
  },
];

const paymentLabels = {
  card: "Credit / Debit Card",
  upi: "UPI",
  cod: "Cash on Delivery",
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, subtotal, deliveryFee, taxes, total, createOrder } = useCart();
  const [address, setAddress] = useState("221B Residency Road, Bangalore");
  const [landmark, setLandmark] = useState("Near Cubbon Park");
  const [paymentMethod, setPaymentMethod] = useState("card");

  if (cartItems.length === 0) {
    return (
      <EmptyState
        title="Checkout is waiting for your cart"
        description="Add something delicious first, then return here to place your order."
        actionLabel="Go to Home"
      />
    );
  }

  const handlePlaceOrder = (event) => {
    event.preventDefault();

    const fullAddress = [address, landmark].filter(Boolean).join(", ");
    const order = createOrder({
      address: fullAddress,
      paymentMethod: paymentLabels[paymentMethod],
    });

    navigate("/order-confirmation", {
      state: { order },
      replace: true,
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Checkout"
        subtitle="Confirm address, choose a payment method, and place your order."
        backTo="/cart"
        backLabel="Back to cart"
      />

      <form onSubmit={handlePlaceOrder} className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <section className="card-surface p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-brand-50 p-3 text-brand-600">
                <MapPinIcon className="h-5 w-5" />
              </div>
              <div className="w-full">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
                  Address
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">Delivery details</h2>
                <div className="mt-5 grid gap-4">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Full address
                    </span>
                    <textarea
                      value={address}
                      onChange={(event) => setAddress(event.target.value)}
                      rows="3"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-300 focus:bg-white"
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Landmark
                    </span>
                    <input
                      value={landmark}
                      onChange={(event) => setLandmark(event.target.value)}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-300 focus:bg-white"
                      placeholder="Apartment, office, or nearby landmark"
                    />
                  </label>
                </div>
              </div>
            </div>
          </section>

          <section className="card-surface p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-brand-50 p-3 text-brand-600">
                <CreditCardIcon className="h-5 w-5" />
              </div>
              <div className="w-full">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
                  Payment
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">Choose a method</h2>

                <div className="mt-5 space-y-3">
                  {paymentMethods.map((method) => {
                    const isSelected = paymentMethod === method.id;

                    return (
                      <label
                        key={method.id}
                        className={[
                          "flex cursor-pointer items-start gap-4 rounded-3xl border p-4 transition",
                          isSelected
                            ? "border-brand-300 bg-brand-50"
                            : "border-slate-200 bg-white hover:border-brand-100",
                        ].join(" ")}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={isSelected}
                          onChange={(event) => setPaymentMethod(event.target.value)}
                          className="mt-1 h-4 w-4 accent-brand-500"
                        />
                        <div>
                          <p className="font-semibold text-slate-900">{method.title}</p>
                          <p className="mt-1 text-sm text-slate-500">{method.description}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-4">
          <OrderSummaryCard
            items={cartItems}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            taxes={taxes}
            total={total}
          />
          <Button type="submit" fullWidth>
            Place Order
          </Button>
        </div>
      </form>
    </div>
  );
}
