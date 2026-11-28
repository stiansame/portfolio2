import { Outlet } from "react-router";
import FloatingLinks from "./FloatingLinks.jsx";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";

export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <Outlet />
      </main>
      <Footer />
      <FloatingLinks />
    </div>
  );
}
