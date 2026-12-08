// App entry — ICT React page
// Layering convention (one folder per component, kebab-case + index.jsx/index.css):
//   Layer 1 global state  → src/context.jsx        (AppProvider: global state + dark mode toggle)
//   Layer 2 mock data     → src/mock/              (per-domain files: destinations / routes / hotels / tickets / reviews / promos / trend)
//   Layer 3 reusable      → src/components/        (section-head / price-display)
//   Layer 4 views         → src/views/             (header-bar / hero-search / promo-strip / destination-grid / route-list / trend-panel / deals-panel / review-wall / footer-bar)
//   Layer 5 layout        → app.jsx                (Provider + root container assembly)

import { ConfigProvider, Empty } from "antd";
import zhCN from "./public/shared/antd-zh.js";
import { AppProvider } from "./src/context.jsx";
import HeaderBar from "./src/views/header-bar/index.jsx";
import HeroSearch from "./src/views/hero-search/index.jsx";
import PromoStrip from "./src/views/promo-strip/index.jsx";
import DestinationGrid from "./src/views/destination-grid/index.jsx";
import RouteList from "./src/views/route-list/index.jsx";
import TrendPanel from "./src/views/trend-panel/index.jsx";
import DealsPanel from "./src/views/deals-panel/index.jsx";
import ReviewWall from "./src/views/review-wall/index.jsx";
import FooterBar from "./src/views/footer-bar/index.jsx";
import "./app.css";

export default function App() {
  return (
    <AppProvider>
      <ConfigProvider
        locale={zhCN}
        wave={{ disabled: true }}
        renderEmpty={() => <Empty style={{ padding: "2rem 0" }} />}
        empty={{ image: "./public/uploads/empty.svg" }}
        spin={{ indicator: <img src="./public/uploads/loading.svg" alt="" className="custom-spin-indicator" /> }}
      >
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
      </ConfigProvider>
    </AppProvider>
  );
}
