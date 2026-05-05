import { MinusIcon, PlusIcon } from "./Icons";

export default function QuantitySelector({
  quantity,
  onIncrement,
  onDecrement,
  compact = false,
}) {
  return (
    <div
      className={[
        "inline-flex items-center rounded-full border border-brand-100 bg-brand-50",
        compact ? "gap-2 px-2 py-1" : "gap-3 px-3 py-2",
      ].join(" ")}
    >
      <button
        onClick={onDecrement}
        type="button"
        className="rounded-full bg-white p-1.5 text-brand-600 shadow-sm transition hover:bg-brand-500 hover:text-white"
        aria-label="Decrease quantity"
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span className="min-w-[1.5rem] text-center text-sm font-semibold text-brand-700">
        {quantity}
      </span>
      <button
        onClick={onIncrement}
        type="button"
        className="rounded-full bg-white p-1.5 text-brand-600 shadow-sm transition hover:bg-brand-500 hover:text-white"
        aria-label="Increase quantity"
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
