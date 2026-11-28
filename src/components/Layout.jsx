import { Outlet } from "react-router";
import FloatingLinks from "./FloatingLinks.jsx";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";

export default function Layout() {
  return (
    // overflow-x-clip: 100vw in the full-width carousel includes the scrollbar; clip (not hidden) keeps the header sticky.
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <Outlet />
      </main>
      <Footer />
      <FloatingLinks />
    </div>
  );
}
