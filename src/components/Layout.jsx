import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import FloatingLinks from "./FloatingLinks.jsx";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";

/**
 * Shared frame for every page: header, the current page, footer and the floating links.
 * Scrolls to the top when the page changes, unless the URL has a #section.
 * @returns {JSX.Element} The page frame with the current route in `<Outlet />`.
 */
export default function Layout() {
  const { pathname, hash } = useLocation();
  // A new page starts at the top; without this, a project page opens at the scroll position of the home page.
  // Links like /#projects are left alone: Home scrolls to that section itself.
  useEffect(() => {
    if (!hash) scrollTo(0, 0);
  }, [pathname, hash]);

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
