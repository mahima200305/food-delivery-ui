function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const variants = {
  primary:
    "bg-brand-500 text-white shadow-lg shadow-brand-500/25 hover:bg-brand-600 active:scale-[0.98]",
  secondary:
    "bg-slate-900 text-white shadow-lg shadow-slate-900/10 hover:bg-slate-800 active:scale-[0.98]",
  outline:
    "border border-slate-200 bg-white text-slate-700 hover:border-brand-200 hover:text-brand-600 active:scale-[0.98]",
  subtle:
    "bg-brand-50 text-brand-700 hover:bg-brand-100 active:scale-[0.98]",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  fullWidth = false,
  as: Component = "button",
  ...props
}) {
  const componentProps =
    Component === "button" ? { type: props.type || "button", ...props } : props;

  return (
    <Component
      className={classNames(
        "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition duration-200",
        variants[variant],
        fullWidth && "w-full",
        className
      )}
      {...componentProps}
    >
      {children}
    </Component>
  );
}
