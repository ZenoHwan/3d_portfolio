import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

// Direct imports (not the ./components barrel) so blog pages don't download three.js.
import Navbar from "./components/Navbar";
import { BlogList, BlogPost } from "./components/Blog";

const Home = lazy(() => import("./Home"));
const Admin = lazy(() => import("./components/Admin"));

const App = () => {
  return (
    <BrowserRouter>
      <Analytics />
      <div id="top" className="site-shell">
        <Navbar />
        <div className="document-column">
          <Suspense fallback={<main id="main-content" className="route-loading" role="status">Loading…</main>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<BlogList />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </Suspense>
          <footer className="site-footer">
            <p>© {new Date().getFullYear()} Hwan Chin Yang</p>
            <a href="#top">Back to top ↑</a>
          </footer>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
