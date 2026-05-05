import { Link } from "react-router-dom";
import { ArrowLeftIcon } from "./Icons";

export default function PageHeader({ title, subtitle, backTo, backLabel = "Back" }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {backTo && (
          <Link
            to={backTo}
            className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-semibold text-slate-600 shadow-soft transition hover:text-brand-600"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            {backLabel}
          </Link>
        )}
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}
      </div>
    </div>
  );
}
