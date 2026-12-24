import { useEffect } from "react";
import "../styles/globals.css";
import "../styles/print.css";
import { AuthProvider } from "../context/AuthContext";

export default function App({ Component, pageProps }) {
  // وقتی نسخه جدید منتشر می‌شود (مخصوصاً در اپ نصب‌شده روی موبایل)، صفحه یک بار تازه می‌شود.
  useEffect(() => {
    const sw = navigator.serviceWorker;
    // در اولین نصب یا وسط فرم‌های مدیریت، تازه‌سازی انجام نمی‌شود.
    if (!sw?.controller) return;
    const reload = () => {
      if (!window.location.pathname.startsWith("/admin")) window.location.reload();
    };
    sw.addEventListener("controllerchange", reload, { once: true });
    return () => sw.removeEventListener("controllerchange", reload);
  }, []);

  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  );
}
