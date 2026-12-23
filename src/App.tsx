import { BrowserRouter, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import CookieNotice from "./components/feature/CookieNotice";
import MobileCallBar from "./components/feature/MobileCallBar";
import SeoHead from "./seo/SeoHead";
import StructuredData from "./seo/StructuredData";

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter basename={__BASE_PATH__}>
        <ScrollToHash />
        <SeoHead />
        <StructuredData />
        <AppRoutes />
        <MobileCallBar />
        <CookieNotice />
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;