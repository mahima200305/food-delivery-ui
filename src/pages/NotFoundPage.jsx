import EmptyState from "../components/EmptyState";

export default function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      description="The page you requested does not exist in this demo app."
      actionLabel="Go to Home"
    />
  );
}
