import { useState } from "react";
import Layout from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";
import BannerSlider from "../components/BannerSlider";
import CategorizedScripts from "../components/CategorizedScripts";

function Home() {
  const [query, setQuery] = useState("");

  return (
    <>
      <div className="home-search">
        <input
          type="search"
          className="category-search-input"
          aria-label="جست‌وجوی نقش اصلی"
          placeholder="جست‌وجوی نقش اصلی… مثلاً: امام"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <BannerSlider />

      <div className="container">
        <CategorizedScripts query={query} />
      </div>
    </>
  );
}

export default function HomePage() {
  return (
    <ProtectedRoute>
      <Layout>
        <Home />
      </Layout>
    </ProtectedRoute>
  );
}