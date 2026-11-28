import { Link } from "react-router";
import { buttonOutline } from "../styles.js";

export default function NotFound() {
  return (
    <section>
      <title>Page not found – Stian Rostad</title>
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-3">The page you are looking for does not exist.</p>
      <Link to="/" className={`${buttonOutline} mt-6`}>
        Back to the home page
      </Link>
    </section>
  );
}
