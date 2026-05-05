import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import CartItem from "../components/CartItem";
import EmptyState from "../components/EmptyState";
import OrderSummaryCard from "../components/OrderSummaryCard";
import PageHeader from "../components/PageHeader";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const navigate = useNavigate();
  const { cartItems, subtotal, deliveryFee, taxes, total } = useCart();

  if (cartItems.length === 0) {
    return (
      <EmptyState
        title="Your cart is feeling light"
        description="Add a few dishes from the home page or any restaurant menu to start your order."
        actionLabel="Browse restaurants"
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Your Cart"
        subtitle="Review items, fine-tune quantities, and proceed when everything looks good."
        backTo="/home"
        backLabel="Keep browsing"
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="space-y-4">
          <OrderSummaryCard
            items={cartItems}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            taxes={taxes}
            total={total}
          />
          <Button fullWidth onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </Button>
          <Button as={Link} to="/home" variant="outline" fullWidth>
            Add more items
          </Button>
        </div>
      </div>
    </div>
  );
}
