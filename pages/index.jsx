import Link from "next/link";
import Layout from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";
import BannerSlider from "../components/BannerSlider";
import CategorizedScripts from "../components/CategorizedScripts";

function Home() {
  return (
    <>
      <div className="home-search">
        <Link href="/search" className="category-search-input">
          جست‌وجوی نقش اصلی… مثلاً: امام
        </Link>
      </div>

      <BannerSlider />

      <div className="container">
        <CategorizedScripts />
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