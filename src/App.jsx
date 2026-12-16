import { Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";

/**
 * Routes of the site. Every page renders inside `Layout`: `/` is `Home`, `/projects/:slug` is `ProjectPage`
 * and any other URL is `NotFound`.
 * @returns {JSX.Element} The route tree.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
