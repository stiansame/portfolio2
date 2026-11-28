import { Link } from "react-router";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5">
      <Link to="/" className="font-semibold hover:text-accent">
        Stian Rostad
      </Link>
      <ThemeToggle />
    </header>
  );
}
