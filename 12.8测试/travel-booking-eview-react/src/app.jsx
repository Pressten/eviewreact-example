// App entry — ICT React page
// Layering convention (one folder per component, kebab-case + index.jsx/index.css):
//   Layer 1 global state  → src/context.jsx        (AppProvider: global state + dark mode toggle)
//   Layer 2 mock data     → src/mock/              (per-domain files: destinations / routes / hotels / tickets / reviews / promos / trend)
//   Layer 3 reusable      → src/components/        (section-head / price-display)
//   Layer 4 views         → src/views/             (header-bar / hero-search / promo-strip / destination-grid / route-list / trend-panel / deals-panel / review-wall / footer-bar)
//   Layer 5 layout        → app.jsx                (Provider + root container assembly)

import { useEffect } from "react";
import { AppProvider, useApp } from "./context.jsx";
import HeaderBar from "./views/header-bar/index.jsx";
import HeroSearch from "./views/hero-search/index.jsx";
import PromoStrip from "./views/promo-strip/index.jsx";
import DestinationGrid from "./views/destination-grid/index.jsx";
import RouteList from "./views/route-list/index.jsx";
import TrendPanel from "./views/trend-panel/index.jsx";
import DealsPanel from "./views/deals-panel/index.jsx";
import ReviewWall from "./views/review-wall/index.jsx";
import FooterBar from "./views/footer-bar/index.jsx";
import "./app.css";

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

// AppShell — 布局壳。isDark 来自 context.jsx 的 AppProvider（不用本地 useState）。
function AppShell() {
  const { isDark, toggleDark } = useApp();

  // 黑白主题双轨切换：body aui3_1_dark 轨（eview 组件库暗色覆盖层）+ html .dark 轨（自定义 token 四层）
  // 源项目单轨只切 <html>.dark；eview-react 产物双轨。aui3_1 已在 index.html 的 <body> 上常驻。
  useEffect(() => {
    document.body.classList.toggle("aui3_1_dark", isDark);     // body 轨：eview 组件库暗色
    document.documentElement.classList.toggle("dark", isDark); // html 轨：自定义 token 四层
  }, [isDark]);

  return (
    <div className="app-root">
      <HeaderBar />
      <HeroSearch />
      <main className="app-main">
        <PromoStrip />
        <DestinationGrid />
        <RouteList />
        <TrendPanel />
        <DealsPanel />
        <ReviewWall />
      </main>
      <FooterBar />
    </div>
  );
}
