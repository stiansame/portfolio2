import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="p-8">
      <title>Page not found – Stian Rostad</title>
      <h1 className="text-4xl font-bold">Page not found</h1>
      <Link to="/" className="underline">
        Back to the home page
      </Link>
    </main>
  );
}
