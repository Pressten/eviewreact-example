// App entry — ICT React page
// Layering convention (one folder per component, kebab-case + index.jsx/index.css):
//   Layer 1 global state  → src/context.jsx        (AppProvider: global state + dark mode toggle)
//   Layer 2 mock data     → src/mock/              (per-domain files, e.g. device.js / alarm.js)
//   Layer 3 reusable      → src/components/{name}/ (cross-view, e.g. status-tag / section-card)
//   Layer 4 views         → src/views/{name}/      (one per tab/section, e.g. device-table / header-bar)
//   src/utils/            → pure function utilities (formatNumber, debounce, etc.)
//   src/hooks/            → custom React hooks (useDebounce, useTableData, etc.)
//   src/constants/        → enums and config constants (STATUS_MAP, PAGE_SIZE, etc.)
//   src/styles/           → cross-view shared CSS (utility classes, keyframes; not antd overrides)
//   Layer 5 layout        → app.jsx                (Provider + root container assembly)
//
// Styling: custom styles in component folder's index.css; prefer tokens for visual values.

import { useState } from "react";
import { ConfigProvider, Empty, Tabs } from "antd";
import zhCN from "./public/shared/antd-zh.js";
import { AppProvider } from "./src/context.jsx";
import HeaderBar from "./src/views/header-bar/index.jsx";
import SideMenu from "./src/views/side-menu/index.jsx";
import DeviceList from "./src/views/device-list/index.jsx";
import BatchWizard from "./src/views/batch-wizard/index.jsx";
import MonitorDashboard from "./src/views/monitor-dashboard/index.jsx";
import { MENU_TO_TAB, TAB_TO_MENU } from "./src/constants/index.js";
import "./app.css";

// 网络设备管理控制台 — 顶部栏 + 左侧导航 + 主内容 Tabs（设备列表 / 批量新增向导 / 监控大盘）
// 菜单与 Tabs 双向联动：点菜单切面板，点 Tabs 同步菜单高亮
export default function App() {
  const [tabKey, setTabKey] = useState("devices");
  const [menuKey, setMenuKey] = useState("overview");

  const handleMenuSelect = (key) => {
    setMenuKey(key);
    setTabKey(MENU_TO_TAB[key] || "devices");
  };

  const handleTabChange = (key) => {
    setTabKey(key);
    setMenuKey(TAB_TO_MENU[key] || "overview");
  };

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
          <div className="app-body">
            <SideMenu activeKey={menuKey} onSelect={handleMenuSelect} />
            <main className="app-main">
              <Tabs
                activeKey={tabKey}
                onChange={handleTabChange}
                items={[
                  {
                    key: "devices",
                    label: "设备列表",
                    children: (
                      <div className="tab-panel">
                        <DeviceList />
                      </div>
                    ),
                  },
                  {
                    key: "wizard",
                    label: "批量新增向导",
                    children: (
                      <div className="tab-panel">
                        <BatchWizard />
                      </div>
                    ),
                  },
                  {
                    key: "dashboard",
                    label: "监控大盘",
                    children: (
                      <div className="tab-panel">
                        <MonitorDashboard />
                      </div>
                    ),
                  },
                ]}
              />
            </main>
          </div>
        </div>
      </ConfigProvider>
    </AppProvider>
  );
}
