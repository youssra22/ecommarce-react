import EmptyState from "@/components/ui/EmptyState";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <EmptyState
      title="Oops! Nothing Here"
      text="We could not find this page."
      href="/"
      linkLabel="Go to Homepage"
    />
  );
}
