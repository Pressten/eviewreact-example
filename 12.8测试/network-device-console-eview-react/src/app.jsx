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

import { useEffect, useState } from "react";
import Tab, { TabItem } from "@nce/eview-react/Tab";
import { AppProvider, useApp } from "./context.jsx";
import HeaderBar from "./views/header-bar/index.jsx";
import SideMenu from "./views/side-menu/index.jsx";
import DeviceList from "./views/device-list/index.jsx";
import BatchWizard from "./views/batch-wizard/index.jsx";
import MonitorDashboard from "./views/monitor-dashboard/index.jsx";
import { MENU_TO_TAB, TAB_TO_MENU } from "./constants/index.jsx";
import "./app.css";

// 网络设备管理控制台 — 顶部栏 + 左侧导航 + 主内容 Tabs（设备列表 / 批量新增向导 / 监控大盘）
// 菜单与 Tabs 双向联动：点菜单切面板，点 Tabs 同步菜单高亮
function AppShell() {
  const { isDark } = useApp();
  const [tabKey, setTabKey] = useState("devices");
  const [menuKey, setMenuKey] = useState("overview");

  // 黑白主题双轨切换：html .dark 轨（自定义 token 四层）+ body aui3_1_dark 轨（eview 组件库暗色覆盖层）
  useEffect(() => {
    document.body.classList.toggle('aui3_1_dark', isDark);     // body 轨：eview 组件库暗色
    document.documentElement.classList.toggle('dark', isDark); // html 轨：自定义 token 四层
  }, [isDark]);

  const handleMenuSelect = (key) => {
    setMenuKey(key);
    setTabKey(MENU_TO_TAB[key] || "devices");
  };

  const handleTabChange = (key) => {
    setTabKey(key);
    setMenuKey(TAB_TO_MENU[key] || "overview");
  };

  // eview Tab 是 index 驱动：key → index 桥接，onClick 用 index 回查 key（禁止拿 title 当 key）
  const appTabs = [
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
  ];

  return (
    <div className="app-root">
      <HeaderBar />
      <div className="app-body">
        <SideMenu activeKey={menuKey} onSelect={handleMenuSelect} />
        <main className="app-main">
          <Tab
            draggable={false}
            selectedIndex={appTabs.findIndex((t) => t.key === tabKey)}
            onClick={(index) => handleTabChange(appTabs[index]?.key)}
          >
            {(appTabs || []).map((t) => (
              <TabItem key={t.key} title={t.label}>
                {t.children}
              </TabItem>
            ))}
          </Tab>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
