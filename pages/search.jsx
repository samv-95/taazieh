import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";
import { supabase } from "../lib/supabase";

const KEY = "recent-searches";
const MAX = 8;

function Search() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState([]);
  const [scripts, setScripts] = useState(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (Array.isArray(saved)) setRecent(saved);
    } catch {}
    (async () => {
      const { data } = await supabase
        .from("scripts")
        .select("id, title, type, role_name, topic")
        .order("created_at", { ascending: false });
      setScripts(data || []);
    })();
  }, []);

  // عبارت در آدرس نگه داشته می‌شود تا با «بازگشت» از یک نسخه پاک نشود.
  useEffect(() => {
    if (router.isReady && typeof router.query.q === "string") setQuery(router.query.q);
  }, [router.isReady]); // eslint-disable-line react-hooks/exhaustive-deps

  const change = (value) => {
    setQuery(value);
    router.replace({ pathname: "/search", query: value ? { q: value } : {} }, undefined, { shallow: true });
  };

  const store = (list) => {
    setRecent(list);
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {}
  };

  const q = query.trim();
  const remember = () => q && store([q, ...recent.filter((r) => r !== q)].slice(0, MAX));
  const results = q && scripts ? scripts.filter((s) => s.role_name?.includes(q)) : [];

  return (
    <div className="container">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          remember();
          document.activeElement?.blur();
        }}
      >
        <input
          type="search"
          enterKeyHint="search"
          autoFocus
          className="category-search-input"
          aria-label="جست‌وجوی نقش اصلی"
          placeholder="جست‌وجوی نقش اصلی… مثلاً: امام"
          value={query}
          onChange={(e) => change(e.target.value)}
        />
      </form>

      {!q && (
        <>
          <div className="recent-head">
            <strong>جستجوهای اخیر</strong>
            {recent.length > 0 && (
              <button type="button" className="recent-clear" onClick={() => store([])}>
                پاک کردن همه
              </button>
            )}
          </div>
          {recent.length === 0 && <p className="hint">هنوز جستجویی ندارید.</p>}
          {recent.map((r) => (
            <div className="recent-item" key={r}>
              <button type="button" onClick={() => change(r)}>{r}</button>
              <button type="button" aria-label={`حذف ${r}`} onClick={() => store(recent.filter((x) => x !== r))}>
                ✕
              </button>
            </div>
          ))}
        </>
      )}

      {q && !scripts && <p>در حال بارگذاری…</p>}
      {q && scripts && results.length === 0 && <p className="hint">چیزی پیدا نشد.</p>}

      <div className="category-list">
        {results.map((s) => (
          <Link key={s.id} href={`/scripts/${s.id}`} className="script-list-item" onClick={remember}>
            <h3>{s.role_name?.trim() || s.title}</h3>
            <div className="meta">
              {s.type === "jong" ? "جُنگ" : "مجلس"}
              {s.topic ? ` · ${s.topic}` : ""}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <ProtectedRoute>
      <Layout>
        <Search />
      </Layout>
    </ProtectedRoute>
  );
}
