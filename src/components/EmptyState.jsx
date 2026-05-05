import { Link } from "react-router-dom";
import Button from "./Button";
import Card from "./Card";
import { SparklesIcon } from "./Icons";

export default function EmptyState({
  title,
  description,
  actionLabel,
  actionTo = "/home",
}) {
  return (
    <Card className="mx-auto max-w-xl p-8 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-500">
        <SparklesIcon className="h-7 w-7" />
      </div>
      <h2 className="mt-5 text-2xl font-bold text-slate-900">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
      {actionLabel && (
        <Button as={Link} to={actionTo} className="mt-6">
          {actionLabel}
        </Button>
      )}
    </Card>
  );
}
