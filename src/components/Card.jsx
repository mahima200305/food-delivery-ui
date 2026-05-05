function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Card({ children, className = "", hover = false }) {
  return (
    <div
      className={classNames(
        "card-surface",
        hover && "transition duration-300 hover:-translate-y-1 hover:shadow-lift",
        className
      )}
    >
      {children}
    </div>
  );
}
